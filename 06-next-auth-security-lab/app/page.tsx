export default function HomePage() {
  return (
    <main>
      <h1>06 - Next Auth Security Lab</h1>
      <p>Pratique autenticacao, autorizacao e headers de seguranca.</p>
      <ul>
        <li><a href="/login">Login</a></li>
        <li><a href="/dashboard">Dashboard protegida</a></li>
        <li><a href="/admin">Area admin protegida por RBAC</a></li>
      </ul>
    </main>
  );
}
