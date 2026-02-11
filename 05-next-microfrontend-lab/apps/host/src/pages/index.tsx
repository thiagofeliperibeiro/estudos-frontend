import dynamic from 'next/dynamic';

// Host carrega remotes em runtime, mantendo independencia de deploy entre apps.
const CatalogApp = dynamic(() => import('catalog/CatalogApp'), {
  // SSR desligado para evitar acoplamento do host ao runtime server de cada remote.
  ssr: false,
  loading: () => <p>Carregando Catalog...</p>
});

const CartApp = dynamic(() => import('cart/CartApp'), {
  // Fallback de UX enquanto o remote resolve o bundle federado.
  ssr: false,
  loading: () => <p>Carregando Cart...</p>
});

export default function HomePage() {
  return (
    <main className="layout">
      <header className="header">
        <h1>05 - Next Microfrontend Lab</h1>
        <p>Host app carregando remotes em runtime via Module Federation.</p>
      </header>

      <section className="card">
        <h2>Catalog MFE</h2>
        <CatalogApp />
      </section>

      <section className="card">
        <h2>Cart MFE</h2>
        <CartApp />
      </section>
    </main>
  );
}
