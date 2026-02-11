// Mapa de navegacao para comparar estrategias de renderizacao lado a lado.
const routes = [
  { href: '/ssr', title: 'SSR', detail: 'Renderiza no servidor a cada request.' },
  { href: '/ssg', title: 'SSG', detail: 'Geracao estatica no build.' },
  { href: '/isr', title: 'ISR', detail: 'Revalida pagina estatica em intervalo.' },
  { href: '/csr', title: 'CSR', detail: 'Renderizacao principal no cliente.' },
  { href: '/rsc', title: 'RSC', detail: 'React Server Components no App Router.' },
  { href: '/hybrid', title: 'Hybrid', detail: 'Server component + client component.' },
  { href: '/actions', title: 'Server Actions', detail: 'Mutacoes do cliente para servidor sem API manual.' }
];

export default function HomePage() {
  return (
    <main>
      <h1>Next Rendering Lab</h1>
      <p>Estudo comparativo de renderizacao client side e server side no Next.js.</p>
      <div className="grid">
        {/* Cada rota destaca um trade-off de custo, SEO, latencia e consistencia de dado. */}
        {routes.map((route) => (
          <article key={route.href} className="card">
            <h2>{route.title}</h2>
            <p>{route.detail}</p>
            <a href={route.href}>Abrir exemplo</a>
          </article>
        ))}
      </div>
    </main>
  );
}
