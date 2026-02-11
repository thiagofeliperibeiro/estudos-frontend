import CatalogApp from '../components/CatalogApp';

export default function CatalogStandalonePage() {
  return (
    <main className="container">
      <h1>Catalog Standalone</h1>
      <p>Microfrontend rodando isoladamente na porta 3051.</p>
      <CatalogApp />
    </main>
  );
}
