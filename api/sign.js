// Handtekening voor een foto- of video-upload naar Cloudinary.
// De browser mag alleen uploaden met een handtekening van deze functie. Die geven we alleen
// voor een spel dat echt bezig is, met een maximum per spel (4 per vakje) en een lijst van
// toegestane bestandssoorten die in de handtekening zit (Cloudinary weigert de rest).
//
// POST /api/sign { code } → { ok, api_key, timestamp, folder, upload_preset, allowed_formats, signature }
import crypto from 'crypto';
import { getDb, CODE_RE, takeBudget } from './_db.js';

const FORMATS = 'jpg,jpeg,png,webp,heic,heif,gif,mp4,mov,webm,m4v,3gp,mkv,avi';
const UPLOADS_PER_CELL = 4;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  // Nooit een lege of rare code: die mag geen pad naar de hele /games-tak worden.
  const code = typeof req.body?.code === 'string' ? req.body.code.toUpperCase() : '';
  if (!CODE_RE.test(code)) return res.status(400).json({ ok: false, reason: 'code' });
  try {
    const db = getDb();
    const g = (await db.ref(`games/${code}`).once('value')).val();
    if (!g || g.status !== 'playing' || g.over || !Array.isArray(g.cells) || (g.expiresAt && g.expiresAt < Date.now())) {
      return res.status(403).json({ ok: false, reason: 'not_playing' });
    }
    if (!(await takeBudget(db, code, 'uploads', g.cells.length * UPLOADS_PER_CELL))) {
      return res.status(429).json({ ok: false, reason: 'too_many_uploads' });
    }
    const params = { allowed_formats: FORMATS, folder: 'lockout-bingo', timestamp: Math.floor(Date.now() / 1000), upload_preset: 'lockout_bingo' };
    // Spellen van de stresstest krijgen een nepsignatuur: de upload zelf wordt dan in de testbrowser onderschept.
    if (g.stresstest === true) return res.status(200).json({ ok: true, ...params, api_key: 'stresstest', signature: 'stresstest' });
    const secret = process.env.CLOUDINARY_API_SECRET, apiKey = process.env.CLOUDINARY_API_KEY;
    if (!secret || !apiKey) return res.status(500).json({ ok: false, reason: 'config' });
    const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join('&');
    const signature = crypto.createHash('sha1').update(toSign + secret).digest('hex');
    return res.status(200).json({ ok: true, ...params, api_key: apiKey, signature });
  } catch (e) {
    console.error('sign fout:', e);
    return res.status(500).json({ ok: false, reason: 'server' });
  }
}
