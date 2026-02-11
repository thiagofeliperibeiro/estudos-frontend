import { getBaseUrl } from '../../lib/baseUrl';

type LivePayload = {
  generatedAt: string;
  prices: Array<{ sku: string; value: number }>;
};

type CatalogPayload = {
  generatedAt: string;
  items: Array<{ slug: string; title: string }>;
};

export default async function CacheDecisionPage() {
  // Esta pagina mostra que a mesma tela pode combinar politicas diferentes de cache.
  const baseUrl = getBaseUrl();

  // BOA PRATICA: no-store para dado com risco alto de inconsistencia.
  const liveRequest = fetch(`${baseUrl}/api/live-prices`, { cache: 'no-store' });

  // BOA PRATICA: revalidate para dado que aceita atraso curto (economia de custo).
  const revalidatedRequest = fetch(`${baseUrl}/api/catalog?mode=revalidate`, {
    next: { revalidate: 90 }
  });

  // BOA PRATICA: force-cache para dado quase imutavel.
  const forceCachedRequest = fetch(`${baseUrl}/api/catalog?mode=force`, {
    cache: 'force-cache'
  });

  // Requests independentes em paralelo reduzem latencia agregada.
  const [live, revalidated, forced] = (await Promise.all([
    liveRequest.then((response) => response.json()),
    revalidatedRequest.then((response) => response.json()),
    forceCachedRequest.then((response) => response.json())
  ])) as [LivePayload, CatalogPayload, CatalogPayload];

  return (
    <main>
      <h1>Decisao de Cache</h1>
      <p>Cache nao e "tudo ou nada". A politica ideal depende do risco de dado stale.</p>

      <section className="card">
        <h2>cache: no-store</h2>
        <p>
          <span className="badge">Quando usar</span> dado critico por request (preco/saldo/permissao).
        </p>
        <p>Gerado em: {live.generatedAt}</p>
        <ul>
          {live.prices.map((item) => (
            <li key={item.sku}>
              {item.sku}: R$ {item.value.toFixed(2)}
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>next.revalidate = 90</h2>
        <p>
          <span className="badge">Quando usar</span> dado que aceita atraso curto para reduzir custo.
        </p>
        <p>Gerado em: {revalidated.generatedAt}</p>
        <ul>
          {revalidated.items.map((item) => (
            <li key={item.slug}>{item.title}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>cache: force-cache</h2>
        <p>
          <span className="badge">Quando usar</span> dado quase imutavel (docs e tabelas estaveis).
        </p>
        <p>Gerado em: {forced.generatedAt}</p>
        <ul>
          {forced.items.map((item) => (
            <li key={item.slug}>{item.title}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>Regra pratica</h2>
        <pre>{`Risco alto de inconsistencia -> no-store\nRisco medio e alto trafego -> revalidate\nRisco baixo e conteudo estavel -> force-cache/static`}</pre>
      </section>

      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
