// Gedeelde serverhulp (bestanden met _ zijn voor Vercel geen eigen URL).
import admin from 'firebase-admin';

export const CODE_RE = /^[A-Z0-9]{6}$/;
export const PHOTO_RE = /^https:\/\/res\.cloudinary\.com\/dxgedixra\/(image|video)\/upload\/[^\s"'<>\x5c]{1,400}$/;

export function getDb() {
  if (!admin.apps.length) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT is niet ingesteld.');
    const json = raw.trim().startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8');
    admin.initializeApp({
      credential: admin.credential.cert(JSON.parse(json)),
      databaseURL: 'https://stad-bingo-default-rtdb.europe-west1.firebasedatabase.app',
    });
  }
  return admin.database();
}

// Eén AI-oproep voor een spel tellen tegen een plafond (kosten). true = mag.
export async function takeBudget(db, code, field, max) {
  const r = await db.ref(`games/${code}/${field}`).transaction((n) => ((n || 0) >= max ? undefined : (n || 0) + 1));
  return r.committed;
}
