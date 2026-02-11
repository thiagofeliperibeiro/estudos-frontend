import CartApp from '../components/CartApp';

export default function CartStandalonePage() {
  return (
    <main className="container">
      <h1>Cart Standalone</h1>
      <p>Microfrontend rodando isoladamente na porta 3052.</p>
      <CartApp />
    </main>
  );
}
