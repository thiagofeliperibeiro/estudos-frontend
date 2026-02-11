import { getSlowData } from '../lib/perf';

export default async function SlowServerBlock() {
  const data = await getSlowData();

  return (
    <div style={{ border: '1px solid #cbd5e1', padding: '0.8rem', borderRadius: 8 }}>
      <p>Dados lentos carregados no server.</p>
      <p>Gerado em: {data.generatedAt}</p>
      <p>Payload: {data.payload.join(' | ')}</p>
    </div>
  );
}
