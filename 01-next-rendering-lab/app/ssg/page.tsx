const generatedAt = new Date().toISOString();

export const dynamic = 'force-static';

export default function SsgPage() {
  return (
    <main>
      <h1>SSG</h1>
      <p>Conteudo estatico gerado no build.</p>
      <p>
        <span className="badge">Build Time</span> Gerado em: <strong>{generatedAt}</strong>
      </p>
      <a href="/">Voltar</a>
    </main>
  );
}
