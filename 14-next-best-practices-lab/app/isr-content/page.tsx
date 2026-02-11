import { getArticles } from '../../lib/data';

// BOA PRATICA: ISR para conteudo que muda, mas nao precisa ser realtime.
// Revalida a cada 60s, reduzindo custo de servidor sem ficar desatualizado por horas.
// Pense nesse valor como um contrato de "staleness aceitavel" com o negocio.
export const revalidate = 60;

export default async function IsrContentPage() {
  const articles = await getArticles();

  return (
    <main>
      <h1>ISR Conteudo</h1>
      <p>
        Estrategia para blog/news interno. Conteudo pode ficar ate 60 segundos atrasado sem impacto serio.
      </p>
      <p>
        <span className="badge">Quando usar</span> Blog, changelog, listagem editorial.
      </p>

      <ul>
        {articles.map((article) => (
          <li key={article.slug}>{article.title}</li>
        ))}
      </ul>

      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
