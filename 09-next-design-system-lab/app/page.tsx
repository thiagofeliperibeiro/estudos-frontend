import ProductCard from '../components/composites/ProductCard';
import Input from '../components/primitives/Input';

export default function HomePage() {
  return (
    <main>
      <h1>09 - Next Design System Lab</h1>
      <p>Tokens, primitives, composicao e acessibilidade.</p>

      <section style={{ marginBottom: '1rem' }}>
        <label htmlFor="search">Busca</label>
        <Input id="search" placeholder="Pesquisar componente" />
      </section>

      <section className="grid">
        <ProductCard name="Curso de React" price={299} />
        <ProductCard name="Curso de Next.js" price={349} />
      </section>
    </main>
  );
}
