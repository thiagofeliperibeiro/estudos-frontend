import { NextResponse } from 'next/server';
import { getArticles } from '../../../lib/data';

export async function GET() {
  // Simula endpoint editorial/estavel que tolera cache compartilhado.
  const items = await getArticles();

  return NextResponse.json(
    {
      generatedAt: new Date().toISOString(),
      items
    },
    {
      headers: {
        // BOA PRATICA: dado sem criticidade alta pode usar cache de edge/CDN.
        // s-maxage controla cache compartilhado (CDN/proxy).
        // stale-while-revalidate evita bloquear usuario durante refresh de cache.
        'Cache-Control': 'public, s-maxage=90, stale-while-revalidate=300'
      }
    }
  );
}
