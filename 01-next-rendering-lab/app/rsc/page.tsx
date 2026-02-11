import { getProducts, getServerNow } from '../../lib/data';

export default async function RscPage() {
  const [products, serverNow] = await Promise.all([getProducts(), getServerNow()]);

  return (
    <main>
      <h1>RSC (React Server Components)</h1>
      <p>Componente renderizado no servidor sem bundle client-side desnecessario.</p>
      <p>
        <span className="badge">Server</span> Render em: <strong>{serverNow}</strong>
      </p>
      <ul className="list">
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - R$ {product.price.toFixed(2)}
          </li>
        ))}
      </ul>
      <a href="/">Voltar</a>
    </main>
  );
}
