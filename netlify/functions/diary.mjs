import { getStore } from '@netlify/blobs';
import { getUser } from '@netlify/identity';

const STORE = getStore({ name: 'equilibrio-diaries', region: 'eu-central-1', consistency: 'strong' });
const json = (payload, status = 200) => new Response(JSON.stringify(payload), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});

export default async (request) => {
  const user = await getUser();
  if (!user) return json({ error: 'Accedi per sincronizzare il diario.' }, 401);

  if (request.method === 'GET') {
    const saved = await STORE.get(user.id);
    return json({ payload: saved ? JSON.parse(saved) : null });
  }

  if (request.method === 'PUT') {
    const raw = await request.text();
    if (raw.length > 1_000_000) return json({ error: 'Il diario supera la dimensione consentita.' }, 413);
    let data;
    try { data = JSON.parse(raw); } catch { return json({ error: 'Dati non validi.' }, 400); }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return json({ error: 'Formato dati non valido.' }, 400);
    await STORE.set(user.id, JSON.stringify(data));
    return json({ saved: true });
  }

  return json({ error: 'Metodo non consentito.' }, 405);
};
