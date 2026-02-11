const baseUrl = process.env.NEXT_PUBLIC_BFF_URL || 'http://localhost:3111';

export async function getCatalog(search?: string) {
  const query = search ? `?search=${encodeURIComponent(search)}` : '';
  const response = await fetch(`${baseUrl}/catalog${query}`, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error('Falha ao carregar catalogo');
  }

  return response.json() as Promise<{ items: Array<{ id: number; name: string; price: number }>; total: number }>;
}
