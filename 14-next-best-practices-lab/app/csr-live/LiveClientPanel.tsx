'use client';

import { useEffect, useMemo, useState } from 'react';

type Price = {
  sku: string;
  value: number;
};

export default function LiveClientPanel() {
  const [items, setItems] = useState<Price[]>([]);
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);

  const load = async () => {
    setLoading(true);
    // Mesmo no client, podemos explicitar politica de cache por request.
    // Aqui usamos no-store porque preco simulado muda frequentemente.
    const response = await fetch('/api/live-prices', { cache: 'no-store' });
    const payload = (await response.json()) as { prices: Price[] };
    setItems(payload.prices);
    setLoading(false);
  };

  useEffect(() => {
    // Carga inicial ao montar o componente.
    void load();
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;
    // Polling simples: bom para demo, mas em producao considere SSE/WebSocket quando necessario.
    const id = setInterval(() => {
      void load();
    }, 3000);
    return () => clearInterval(id);
  }, [autoRefresh]);

  // useMemo evita recalcular total em renderes sem mudanca de itens.
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  return (
    <section className="card">
      <p>
        <span className="badge">Quando usar CSR</span> Interacao intensa, polling e atualizacao sem reload.
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button type="button" onClick={() => void load()} disabled={loading}>
          {loading ? 'Atualizando...' : 'Atualizar agora'}
        </button>

        <button type="button" onClick={() => setAutoRefresh((value) => !value)}>
          {autoRefresh ? 'Parar auto refresh' : 'Ligar auto refresh (3s)'}
        </button>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item.sku}>
            {item.sku}: R$ {item.value.toFixed(2)}
          </li>
        ))}
      </ul>

      <p>
        <strong>Total:</strong> R$ {total.toFixed(2)}
      </p>
    </section>
  );
}
