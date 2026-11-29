import { getDb, CODE_RE, takeBudget } from './_db.js';

// Recap — Claude schrijft korte titelkaart-teksten (intro + outro) voor de aftermovie.

export const config = {
  api: { bodyParser: { sizeLimit: '256kb' } },
};

const SYSTEM = `Je schrijft korte, energieke titelkaart-teksten voor de "aftermovie" van een potje Lockout-Bingo: een locatie-bingo waarin teams opdrachten in de stad uitvoeren en foto's insturen.

Toon: speels, feestelijk, een tikje filmisch. Nederlands. Kort.

Antwoord ALTIJD exact in dit JSON-formaat, zonder markdown:
{
  "intro": "<1 korte zin om de aftermovie te openen, max 8 woorden>",
  "outro": "<1 korte zin om af te sluiten, max 10 woorden>"
}`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'ANTHROPIC_API_KEY is niet ingesteld.' });

  // Alleen voor een echt spel dat bezig of afgelopen is, en maar één AI-oproep per spel (kosten).
  const code = typeof req.body?.code === 'string' ? req.body.code.toUpperCase() : '';
  if (!CODE_RE.test(code)) return res.status(400).json({ error: 'spel ontbreekt.' });
  const db = getDb();
  const g = (await db.ref(`games/${code}`).once('value')).val();
  if (!g || (g.status !== 'playing' && g.status !== 'over')) return res.status(404).json({ error: 'geen spel.' });
  if (g.recap) return res.status(200).json(g.recap);
  if (g.stresstest === true) return res.status(200).json({ intro: 'Stresstest-film', outro: 'Einde test' });
  if (!(await takeBudget(db, code, 'recapTries', 2))) return res.status(429).json({ error: 'al gedaan voor dit spel.' });
  const cells = g.cells || [];
  const teams = (g.teams || []).map((t, k) => ({ name: String(t.name || '').slice(0, 30), score: cells.filter((c) => c.claimed === k + 1).length }));
  const winner = g.winner >= 0 ? String(g.teams?.[g.winner]?.name || '').slice(0, 30) : null;
  const mode = g.mode;
  const photoCount = cells.filter((c) => c.photo).length;

  const summary = [
    `Spelmodus: ${mode || 'onbekend'}.`,
    `Teams: ${(teams || []).map(t => `${t.name} (${t.score})`).join(', ') || 'onbekend'}.`,
    winner ? `Winnaar: ${winner}.` : 'Geen duidelijke winnaar.',
    `Aantal ingestuurde foto's: ${photoCount || 0}.`,
  ].join(' ');

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 200,
        system: SYSTEM,
        messages: [{ role: 'user', content: `Schrijf intro en outro voor deze aftermovie.\n${summary}` }],
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      console.error('Anthropic fout:', data);
      return res.status(response.status).json({ error: data.error?.message || 'Anthropic API fout' });
    }

    const text = data.content?.[0]?.text || '';
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) return res.status(500).json({ error: 'Geen geldig antwoord.', raw: text });

    const r = JSON.parse(m[0]);
    const out = { intro: String(r.intro || '').slice(0, 120), outro: String(r.outro || '').slice(0, 140) };
    await db.ref(`games/${code}/recap`).set(out);   // volgende keer uit de opslag: geen nieuwe AI-kosten
    return res.status(200).json(out);
  } catch (err) {
    console.error('Recap fout:', err);
    return res.status(500).json({ error: 'Recap tijdelijk onbeschikbaar: ' + err.message });
  }
}
