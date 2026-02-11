import { getBaseUrl } from '../../lib/baseUrl';

async function fetchSequential(baseUrl: string) {
  const start = performance.now();

  // Aqui criamos waterfall proposital para comparar.
  const catalog = await fetch(`${baseUrl}/api/catalog`, {
    next: { revalidate: 90 }
  }).then((response) => response.json());

  const prices = await fetch(`${baseUrl}/api/live-prices`, {
    cache: 'no-store'
  }).then((response) => response.json());

  return {
    duration: performance.now() - start,
    catalog,
    prices
  };
}

async function fetchParallel(baseUrl: string) {
  const start = performance.now();

  // Como as chamadas sao independentes, Promise.all tende a reduzir tempo total.
  const [catalog, prices] = await Promise.all([
    fetch(`${baseUrl}/api/catalog`, { next: { revalidate: 90 } }).then((response) => response.json()),
    fetch(`${baseUrl}/api/live-prices`, { cache: 'no-store' }).then((response) => response.json())
  ]);

  return {
    duration: performance.now() - start,
    catalog,
    prices
  };
}

export default async function ParallelFetchPage() {
  const baseUrl = getBaseUrl();

  // BOA PRATICA: usar Promise.all quando requests independentes.
  const sequential = await fetchSequential(baseUrl);
  const parallel = await fetchParallel(baseUrl);

  return (
    <main>
      <h1>Fetch paralelo vs sequencial</h1>
      <p>Requests independentes devem ser paralelizados para reduzir latencia total.</p>

      <section className="card">
        <h2>Comparativo</h2>
        <p>Sequencial: {sequential.duration.toFixed(2)}ms</p>
        <p>Paralelo: {parallel.duration.toFixed(2)}ms</p>
      </section>

      <section className="card">
        <h2>Resultado</h2>
        <p>Catalogo: {sequential.catalog.items.length} itens</p>
        <p>Precos: {parallel.prices.prices.length} itens</p>
      </section>

      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
