import DecisionCard from '../components/DecisionCard';

export default function HomePage() {
  // Esta home funciona como "mapa de decisao":
  // cada card aponta para um criterio tecnico diferente.
  return (
    <main>
      <h1>14 - Next Best Practices Lab</h1>
      <p>
        Este lab serve como guia de decisao. Cada rota mostra um caso real e comenta no codigo quando
        usar (ou evitar) cada estrategia.
      </p>

      <div className="grid">
        <DecisionCard
          title="SSR (force-dynamic/no-store)"
          route="/ssr-critical"
          bestFor="dados que mudam por request: preco, saldo, autorizacao"
          caution="custo maior de servidor e latencia em pico"
        >
          Use quando stale data quebra regra de negocio.
        </DecisionCard>

        <DecisionCard
          title="ISR (revalidate)"
          route="/isr-content"
          bestFor="conteudo editorial que aceita segundos/minutos de atraso"
          caution="nao serve para dado critico em tempo real"
        >
          Equilibrio entre performance e atualizacao.
        </DecisionCard>

        <DecisionCard
          title="SSG (force-static)"
          route="/ssg-docs"
          bestFor="paginas quase imutaveis: docs, termos, landing institucional"
          caution="nao ideal para conteudo frequente sem pipeline de rebuild"
        >
          Melhor TTFB e menor custo por request.
        </DecisionCard>

        <DecisionCard
          title="CSR"
          route="/csr-live"
          bestFor="interacao intensa do usuario e dados que atualizam no cliente"
          caution="SEO inicial e TTFB podem piorar se abusar"
        >
          Bom para dashboards interativos e polling.
        </DecisionCard>

        <DecisionCard
          title="Estrategias de Cache"
          route="/cache-decision"
          bestFor="controlar custo e consistencia por tipo de dado"
          caution="cache sem criterio gera bug dificil de rastrear"
        >
          Aprenda a combinar no-store, revalidate e static.
        </DecisionCard>

        <DecisionCard
          title="Server Actions + Validacao"
          route="/server-actions-form"
          bestFor="mutacoes simples no App Router sem criar endpoint manual"
          caution="nao substituir API dedicada em cenarios de integracao complexa"
        >
          Mutacao server-first com validacao e revalidacao de caminho.
        </DecisionCard>

        <DecisionCard
          title="Loading e Error Boundaries"
          route="/loading-error-boundaries"
          bestFor="resiliencia de UX em rotas lentas e falhas de runtime"
          caution="sem observabilidade, erros ficam invisiveis"
        >
          Configure loading.tsx e error.tsx por segmento.
        </DecisionCard>

        <DecisionCard
          title="Fetch paralelo"
          route="/parallel-fetch"
          bestFor="reduzir latencia quando requests sao independentes"
          caution="nao paralelizar dependencias encadeadas"
        >
          Use Promise.all para evitar custo de waterfall desnecessario.
        </DecisionCard>

        <DecisionCard
          title="SEO e Metadata por pagina"
          route="/seo-metadata"
          bestFor="paginas indexaveis e bom compartilhamento social"
          caution="metadata generica prejudica discoverability"
        >
          Use generateMetadata com dados da rota.
        </DecisionCard>
      </div>

      <section className="card">
        <h2>Matriz rapida</h2>
        <pre>{`Dado muda a cada request? -> SSR no-store\nDado aceita atraso (30s, 5min)? -> ISR/revalidate\nDado quase fixo? -> SSG\nDado depende da interacao local? -> CSR\nMutacao simples no App Router? -> Server Actions\nRotas lentas/falhas esperadas? -> loading.tsx + error.tsx\n`}</pre>
      </section>
    </main>
  );
}
