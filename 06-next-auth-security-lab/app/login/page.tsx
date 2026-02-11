'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role })
    });
    setLoading(false);
    router.push('/dashboard');
  };

  return (
    <main>
      <h1>Login Simulado</h1>
      <p>Selecione o papel para testar RBAC.</p>
      <select value={role} onChange={(event) => setRole(event.target.value as 'user' | 'admin')}>
        <option value="user">user</option>
        <option value="admin">admin</option>
      </select>
      <button type="button" onClick={submit} disabled={loading}>
        {loading ? 'Entrando...' : 'Entrar'}
      </button>
    </main>
  );
}
