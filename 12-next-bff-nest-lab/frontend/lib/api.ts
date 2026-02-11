const baseUrl = process.env.BFF_URL || 'http://localhost:3121';
const apiKey = process.env.BFF_API_KEY || 'dev-key';

export async function getCatalog(search?: string) {
  const query = search ? `?search=${encodeURIComponent(search)}` : '';
  const response = await fetch(`${baseUrl}/catalog${query}`, {
    cache: 'no-store',
    headers: {
      'x-api-key': apiKey
    }
  });

  if (!response.ok) {
    throw new Error(`BFF retornou ${response.status}`);
  }

  return response.json() as Promise<{
    total: number;
    items: Array<{ id: number; name: string; price: number }>;
  }>;
}
