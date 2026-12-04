// Zelftest van api/sign.js tegen de Firebase-emulator (raakt de echte database niet).
// Starten: firebase emulators:start --only database --project stad-bingo ; daarna:
//   FIREBASE_DATABASE_EMULATOR_HOST=127.0.0.1:9471 node api/sign.selftest.mjs
process.env.FIREBASE_DATABASE_EMULATOR_HOST ||= '127.0.0.1:9471';
const assert = (await import('node:assert/strict')).default;
const crypto = await import('node:crypto');
const { default: sign } = await import('./sign.js');
const { getDb } = await import('./_db.js');
const db = getDb();
const call = (body, method = 'POST') => new Promise((resolve) => {
  const res = { code: 200, setHeader() {}, status(c) { this.code = c; return this; }, json(b) { resolve({ status: this.code, ...b }); }, end() { resolve({ status: this.code }); } };
  sign({ method, body }, res);
});
const mk = (code, extra = {}) => db.ref(`games/${code}`).set({ status: 'playing', over: false, expiresAt: Date.now() + 3600e3, cells: Array.from({ length: 9 }, () => ({ text: 'x' })), ...extra });

assert.equal((await call({}, 'GET')).status, 405);
assert.equal((await call({ code: '' })).status, 400, 'lege code');
assert.equal((await call({ code: 'ab' })).status, 400, 'korte code');
assert.equal((await call({ code: '../games' })).status, 400, 'pad in code');
assert.equal((await call({ code: 'ZZ0Z01' })).status, 403, 'spel bestaat niet');
await mk('LB0T01', { status: 'lobby' }); assert.equal((await call({ code: 'LB0T01' })).status, 403, 'nog niet gestart');
await mk('LB0T02', { over: true }); assert.equal((await call({ code: 'LB0T02' })).status, 403, 'afgelopen');
await mk('LB0T03', { expiresAt: Date.now() - 1 }); assert.equal((await call({ code: 'LB0T03' })).status, 403, 'verlopen');
await mk('LB0T04', { cells: 'kapot' }); assert.equal((await call({ code: 'LB0T04' })).status, 403, 'kapotte lobby');

// bezig spel (testspel: nepsignatuur, geen geheim nodig). Plafond = 9 vakjes x 4 = 36.
await mk('LB0T05', { stresstest: true });
const first = await call({ code: 'lb0t05' });   // kleine letters mogen
assert.equal(first.status, 200); assert.equal(first.upload_preset, 'lockout_bingo'); assert.equal(first.folder, 'lockout-bingo');
assert.match(first.allowed_formats, /jpg.*mp4/); assert.equal(first.signature, 'stresstest');
for (let i = 1; i < 36; i++) assert.equal((await call({ code: 'LB0T05' })).status, 200);
assert.equal((await call({ code: 'LB0T05' })).status, 429, 'plafond per spel');
assert.equal((await db.ref('gameSecrets/LB0T05/uploads').once('value')).val(), 36);

// echte signatuur: zelfde berekening als Cloudinary (alfabetisch, plus geheim)
process.env.CLOUDINARY_API_KEY = 'sleutel'; process.env.CLOUDINARY_API_SECRET = 'geheim';
await mk('LB0T06');
const real = await call({ code: 'LB0T06' });
const want = crypto.createHash('sha1').update(`allowed_formats=${real.allowed_formats}&folder=lockout-bingo&timestamp=${real.timestamp}&upload_preset=lockout_bingo` + 'geheim').digest('hex');
assert.equal(real.signature, want); assert.equal(real.api_key, 'sleutel');
delete process.env.CLOUDINARY_API_SECRET;
await mk('LB0T07'); assert.equal((await call({ code: 'LB0T07' })).reason, 'config', 'zonder geheim geen handtekening');

for (const c of ['LB0T01', 'LB0T02', 'LB0T03', 'LB0T04', 'LB0T05', 'LB0T06', 'LB0T07']) { await db.ref(`games/${c}`).remove(); await db.ref(`gameSecrets/${c}`).remove(); }
console.log('SIGN-ZELFTEST GOED');
process.exit(0);
