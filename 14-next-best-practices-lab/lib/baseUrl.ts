import { headers } from 'next/headers';

export function getBaseUrl() {
  // Em Server Components, nao existe window.location.
  // Aqui montamos a base URL a partir dos headers da request atual.
  const hdrs = headers();
  const host = hdrs.get('host') || 'localhost:3140';
  const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
  return `${protocol}://${host}`;
}
