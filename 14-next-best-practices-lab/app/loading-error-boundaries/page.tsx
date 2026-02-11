import { unstable_noStore as noStore } from 'next/cache';

type PageProps = {
  searchParams?: { fail?: string };
};

async function slowData() {
  // Delay proposital para evidenciar comportamento do loading.tsx.
  await new Promise((resolve) => setTimeout(resolve, 1400));
  return { renderedAt: new Date().toISOString() };
}

export default async function LoadingErrorBoundariesPage({ searchParams }: PageProps) {
  // BOA PRATICA: pagina dinamica para mostrar loading em navegacao e erros reais de runtime.
  noStore();

  if (searchParams?.fail === '1') {
    throw new Error('Falha simulada para testar error.tsx');
  }

  const data = await slowData();

  return (
    <main>
      <h1>Loading e Error Boundaries</h1>
      <p>
        Use <code>loading.tsx</code> para estado de carregamento por rota e <code>error.tsx</code> para
        fallback resiliente.
      </p>
      <p>
        Renderizado em: <strong>{data.renderedAt}</strong>
      </p>
      <ul>
        <li>
          <a href="/loading-error-boundaries">Recarregar normal</a>
        </li>
        <li>
          <a href="/loading-error-boundaries?fail=1">Disparar erro</a>
        </li>
      </ul>
      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
