import { sum } from '../lib/sum';

export default function HomePage() {
  // Pagina minima para manter build/test/lint exercitando fluxo real de CI/CD.
  return (
    <main>
      <h1>Next Pipeline Lab</h1>
      <p>Projeto para estudo de CI/CD, qualidade e deploy.</p>
      <p>Health check logico: 2 + 3 = {sum(2, 3)}</p>
    </main>
  );
}
