import { getStaticDocs } from '../../lib/data';

const generatedAt = new Date().toISOString();

// BOA PRATICA: force-static para conteudo quase imutavel.
// Ideal para alta cacheabilidade em CDN e baixo custo de infra.
// Se o conteudo mudar, atualize via novo build/deploy.
export const dynamic = 'force-static';

export default async function SsgDocsPage() {
  const docs = await getStaticDocs();

  return (
    <main>
      <h1>SSG Docs</h1>
      <p>
        Pagina estaticamente gerada no build. Excelente para documentacao institucional e paginas legais.
      </p>
      <p>
        <span className="badge">Build time</span> {generatedAt}
      </p>

      <ul>
        {docs.map((doc) => (
          <li key={doc}>{doc}</li>
        ))}
      </ul>

      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
