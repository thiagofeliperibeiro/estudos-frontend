import LiveClientPanel from './LiveClientPanel';

export default function CsrLivePage() {
  // Pagina de vitrine para caso onde interacao cliente domina a UX.
  return (
    <main>
      <h1>CSR Live</h1>
      <p>
        Use client rendering quando a experiencia depende da interacao do usuario e atualizacao frequente.
      </p>
      <p>
        Evite usar CSR para tudo: SEO e first paint podem piorar se o conteudo inicial depender de JS.
      </p>

      <LiveClientPanel />

      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
