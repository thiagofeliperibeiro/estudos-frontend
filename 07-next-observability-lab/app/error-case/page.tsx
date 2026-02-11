'use client';

export default function ErrorCasePage() {
  return (
    <main>
      <h1>Error Case</h1>
      <button
        type="button"
        onClick={() => {
          throw new Error('Erro proposital para testar monitoracao');
        }}
      >
        Disparar erro
      </button>
    </main>
  );
}
