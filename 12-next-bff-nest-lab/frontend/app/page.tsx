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
      <h1>12 - Next BFF Nest Lab</h1>
      <p>NestJS modular com guard e frontend Next consumindo contrato central.</p>

      <form method="get">
        <input name="q" defaultValue={query || ''} placeholder="Buscar item" />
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
