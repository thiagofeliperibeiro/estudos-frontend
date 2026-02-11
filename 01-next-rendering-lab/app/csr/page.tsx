'use client';

import { useEffect, useState } from 'react';

type TimePayload = {
  now: string;
};

export default function CsrPage() {
  const [data, setData] = useState<TimePayload | null>(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    const response = await fetch('/api/time', { cache: 'no-store' });
    const json = (await response.json()) as TimePayload;
    setData(json);
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <main>
      <h1>CSR</h1>
      <p>Dados carregados no cliente apos hidratar a pagina.</p>
      <p>
        <span className="badge">Client</span> Horario da API: <strong>{data?.now || '-'}</strong>
      </p>
      <button type="button" onClick={() => void load()} disabled={loading}>
        {loading ? 'Atualizando...' : 'Atualizar'}
      </button>
      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
