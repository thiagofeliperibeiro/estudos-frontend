import { getServerNow } from '../../lib/data';

export const revalidate = 15;

export default async function IsrPage() {
  const generatedAt = await getServerNow();

  return (
    <main>
      <h1>ISR</h1>
      <p>Pagina estatica com revalidacao automatica a cada 15 segundos.</p>
      <p>
        <span className="badge">Revalidated</span> Ultima geracao: <strong>{generatedAt}</strong>
      </p>
      <a href="/">Voltar</a>
    </main>
  );
}
