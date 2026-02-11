import { Suspense } from 'react';
import SlowServerBlock from '../../components/SlowServerBlock';

export default function StreamingPage() {
  return (
    <main>
      <h1>Streaming + Suspense</h1>
      <p>Parte da UI responde antes do bloco lento terminar.</p>
      <Suspense fallback={<p>Carregando bloco lento...</p>}>
        <SlowServerBlock />
      </Suspense>
    </main>
  );
}
