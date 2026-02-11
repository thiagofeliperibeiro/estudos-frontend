import { unstable_noStore as noStore } from 'next/cache';
import { getLivePrices } from '../../lib/data';

export default async function SsrCriticalPage() {
  // BOA PRATICA: force dinamico quando o dado nao pode ficar stale.
  // Isso evita servir informacao defasada de cache compartilhado.
  noStore();

  const prices = await getLivePrices();

  return (
    <main>
      <h1>SSR Critico</h1>
      <p>
        Exemplo de caso onde cache pode quebrar negocio. Preco/estoque devem refletir o valor mais atual
        possivel.
      </p>
      <p>
        <span className="badge">Quando usar</span> Checkout, saldo, permissao de acesso, ofertas flash.
      </p>

      <ul>
        {prices.map((item) => (
          <li key={item.sku}>
            {item.sku}: R$ {item.value.toFixed(2)}
          </li>
        ))}
      </ul>

      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
