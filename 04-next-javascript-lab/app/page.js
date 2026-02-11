// Este indice organiza topicos de JavaScript que mais geram bug em projetos React.
const labs = [
  { href: '/closures', title: 'Closures', desc: 'Escopo lexico e funcoes de fabrica.' },
  { href: '/event-loop', title: 'Event Loop', desc: 'Microtasks, macrotasks e ordem de execucao.' },
  { href: '/this-context', title: 'this / bind / call', desc: 'Contexto dinamico de funcoes.' },
  { href: '/server-client', title: 'Server vs Client', desc: 'Limite entre codigo no servidor e no navegador.' }
];

export default function HomePage() {
  return (
    <main>
      <h1>Next JavaScript Lab</h1>
      <p>Fundamentos de JavaScript para tomada de decisao em projetos React/Next.</p>
      <div style={{ display: 'grid', gap: '0.75rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {labs.map((lab) => (
          <article key={lab.href} style={{ border: '1px solid #cbd5e1', borderRadius: 10, background: '#fff', padding: '0.8rem' }}>
            <h2>{lab.title}</h2>
            <p>{lab.desc}</p>
            <a href={lab.href}>Estudar</a>
          </article>
        ))}
      </div>
    </main>
  );
}
