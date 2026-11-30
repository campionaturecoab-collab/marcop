const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'public, max-age=300',
  },
});

export default async (request) => {
  if (request.method !== 'GET') return json({ error: 'Metodo non consentito.' }, 405);

  const query = new URL(request.url).searchParams.get('q')?.trim();
  if (!query || query.length < 2) return json({ error: 'Inserisci almeno due caratteri.' }, 400);
  if (query.length > 100) return json({ error: 'Ricerca troppo lunga.' }, 400);

  const upstream = new URL('https://world.openfoodfacts.net/cgi/search.pl');
  upstream.search = new URLSearchParams({
    search_terms: query,
    search_simple: '1',
    action: 'process',
    json: '1',
    page_size: '12',
    fields: 'code,product_name,brands,nutriments,quantity',
  });

  try {
    const response = await fetch(upstream, {
      headers: {
        accept: 'application/json',
        'user-agent': 'EquilibrioPersonalDiary/1.0 (Netlify food search)',
      },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return json({ error: 'Catalogo alimenti momentaneamente non disponibile. Riprova tra poco.' }, 502);
    const data = await response.json();
    return json({ products: Array.isArray(data.products) ? data.products : [] });
  } catch {
    return json({ error: 'Non riesco a raggiungere il catalogo alimenti. Riprova tra poco.' }, 502);
  }
};
