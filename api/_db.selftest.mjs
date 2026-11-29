// Snelle zelftest van de foto-controle en het laden van de AI-routes: node api/_db.selftest.mjs
import assert from 'node:assert/strict';
const { PHOTO_RE, CODE_RE } = await import('./_db.js');
const ok = 'https://res.cloudinary.com/dxgedixra/image/upload/q_auto,w_1600/v1/lockout-bingo/a.png';
assert.ok(PHOTO_RE.test(ok));
assert.ok(PHOTO_RE.test(ok.replace('/image/', '/video/')));
assert.ok(!PHOTO_RE.test('https://evil.example/x.png'));
assert.ok(!PHOTO_RE.test(ok + '"onerror=1'));
assert.ok(!PHOTO_RE.test(ok + '\\x'));
assert.ok(!PHOTO_RE.test('https://res.cloudinary.com/andere/image/upload/a.png'));
assert.ok(CODE_RE.test('AB12CD') && !CODE_RE.test('') && !CODE_RE.test('ab12cd'));
for (const f of ['judge', 'recap', 'redeem', 'cleanup']) assert.equal(typeof (await import(`./${f}.js`)).default, 'function', f + ' laadt niet');
console.log('ZELFTEST GOED');
