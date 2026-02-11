import { cookies } from 'next/headers';

export default function DashboardPage() {
  const role = cookies().get('session_role')?.value || 'anonymous';

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Rota protegida no middleware.</p>
      <p>
        Papel da sessao: <strong>{role}</strong>
      </p>
      <p>
        <a href="/admin">Ir para admin</a>
      </p>
      <form action="/api/logout" method="post">
        <button type="submit">Logout</button>
      </form>
    </main>
  );
}
