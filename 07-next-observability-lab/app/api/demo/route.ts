import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { log } from '../../../lib/logger';

export async function GET() {
  const requestId = headers().get('x-request-id') || 'missing';

  log('info', 'api.demo.called', {
    requestId,
    feature: 'observability-lab'
  });

  return NextResponse.json({
    ok: true,
    requestId,
    now: new Date().toISOString()
  });
}
