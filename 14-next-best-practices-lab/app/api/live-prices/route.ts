import { NextResponse } from 'next/server';
import { getLivePrices } from '../../../lib/data';

export async function GET() {
  // Simula endpoint altamente volatil (dado muda com frequencia).
  const prices = await getLivePrices();

  return NextResponse.json(
    {
      generatedAt: new Date().toISOString(),
      prices
    },
    {
      headers: {
        // BOA PRATICA: endpoint de dado volatil com cache desabilitado.
        'Cache-Control': 'no-store'
      }
    }
  );
}
