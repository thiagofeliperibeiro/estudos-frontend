import { cookies } from 'next/headers';
import { hasPermission, type Role } from '../../lib/rbac';

export default function AdminPage() {
  const role = (cookies().get('session_role')?.value || 'user') as Role;
  const allowed = hasPermission(role, 'admin:read');

  return (
    <main>
      <h1>Area Admin</h1>
      <p>Checagem adicional de permissao no server component.</p>
      <p>
        Autorizado para admin: <strong>{allowed ? 'sim' : 'nao'}</strong>
      </p>
      <a href="/dashboard">Voltar dashboard</a>
    </main>
  );
}
