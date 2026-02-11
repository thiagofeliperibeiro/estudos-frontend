export default function HomePage() {
  // Indice de experimentos para medir impacto real de cada tecnica de performance.
  return (
    <main>
      <h1>08 - Next Performance Lab</h1>
      <p>Estude loading progressivo, cache e custo de hidratação.</p>
      <ul>
        <li><a href="/dynamic-import">Dynamic Import</a></li>
        <li><a href="/streaming">Streaming com Suspense</a></li>
        <li><a href="/cached-data">Cache no servidor</a></li>
      </ul>
    </main>
  );
}
