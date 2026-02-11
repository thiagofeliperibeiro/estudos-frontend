import { log } from './lib/logger';

export async function register() {
  log('info', 'instrumentation.register', {
    runtime: process.env.NEXT_RUNTIME || 'nodejs'
  });
}
