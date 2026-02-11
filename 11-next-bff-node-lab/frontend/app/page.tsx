import { getCatalog } from '../lib/api';

export default async function HomePage({
  searchParams
}: {
  searchParams?: { q?: string };
}) {
  const query = searchParams?.q;
  const data = await getCatalog(query);

  return (
    <main>
      <h1>11 - Next BFF Node Lab</h1>
      <p>BFF em Fastify centralizando contrato para o frontend.</p>

      <form method="get">
        <input name="q" placeholder="Buscar item" defaultValue={query || ''} />
        <button type="submit">Buscar</button>
      </form>

      <p>Total: {data.total}</p>
      <ul>
        {data.items.map((item) => (
          <li key={item.id}>
            {item.name} - R$ {item.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </main>
  );
}
