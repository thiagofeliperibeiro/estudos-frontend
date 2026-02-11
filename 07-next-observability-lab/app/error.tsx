'use client';

import { useEffect } from 'react';

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error('Captured by error boundary:', error.message);
  }, [error]);

  return (
    <main>
      <h1>Erro capturado</h1>
      <p>{error.message}</p>
      <button type="button" onClick={() => reset()}>Tentar novamente</button>
    </main>
  );
}
