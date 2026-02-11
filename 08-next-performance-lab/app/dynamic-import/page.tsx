import dynamic from 'next/dynamic';

const HeavyClientWidget = dynamic(() => import('../../components/HeavyClientWidget'), {
  ssr: false,
  loading: () => <p>Carregando widget pesado...</p>
});

export default function DynamicImportPage() {
  return (
    <main>
      <h1>Dynamic Import</h1>
      <p>Componente pesado carregado sob demanda no cliente.</p>
      <HeavyClientWidget />
    </main>
  );
}
