import type { Metadata } from 'next';

type PageProps = {
  searchParams?: { topic?: string };
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  // Normalizar input ajuda a evitar metadata quebrada por query mal formada.
  const topic = (searchParams?.topic || 'nextjs-best-practices').trim();
  const title = `SEO Playbook - ${topic}`;
  const description = `Boas praticas de metadata para ${topic}`;

  // BOA PRATICA: metadata orientada a conteudo dinamico para SEO/social share.
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article'
    },
    alternates: {
      // Canonical evita indexacao duplicada para variacoes equivalentes de URL.
      canonical: `/seo-metadata?topic=${encodeURIComponent(topic)}`
    }
  };
}

export default function SeoMetadataPage({ searchParams }: PageProps) {
  const topic = (searchParams?.topic || 'nextjs-best-practices').trim();

  return (
    <main>
      <h1>SEO e Metadata</h1>
      <p>Use metadata por pagina para melhorar indexacao e compartilhamento.</p>

      <form method="get" className="card">
        <label htmlFor="topic">Topic</label>
        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input id="topic" name="topic" defaultValue={topic} />
          <button type="submit">Atualizar metadata</button>
        </div>
      </form>

      <section className="card">
        <h2>Boas praticas</h2>
        <ul>
          <li>Title e description unicos por pagina.</li>
          <li>Canonical coerente para evitar duplicidade.</li>
          <li>Open Graph para preview em redes sociais.</li>
          <li>Nao dependa apenas de metadata global.</li>
        </ul>
      </section>

      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
