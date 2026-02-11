import { NextResponse } from 'next/server';
import { getProducts } from '../../../lib/data';

export async function GET() {
  const products = await getProducts(30);
  return NextResponse.json({ products });
}
