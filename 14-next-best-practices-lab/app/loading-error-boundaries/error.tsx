'use client';

import { useEffect } from 'react';

export default function RouteError({
  error,
  reset
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    // Em producao, envie para observabilidade (Sentry/Datadog/etc).
    console.error('Erro capturado em loading-error-boundaries:', error.message);
  }, [error]);

  return (
    <main>
      <h1>Erro de rota</h1>
      <p>Mensagem: {error.message}</p>
      <button type="button" onClick={reset}>
        Tentar novamente
      </button>
      <p>
        <a href="/">Voltar home</a>
      </p>
    </main>
  );
}
