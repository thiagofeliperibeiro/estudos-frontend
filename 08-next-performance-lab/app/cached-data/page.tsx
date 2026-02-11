import { unstable_cache } from 'next/cache';
import { getSlowData } from '../../lib/perf';

const getCached = unstable_cache(async () => getSlowData(), ['cached-data-demo'], {
  revalidate: 30
});

export default async function CachedDataPage() {
  const data = await getCached();

  return (
    <main>
      <h1>Cache no Servidor</h1>
      <p>Revalida a cada 30 segundos.</p>
      <p>Gerado em: {data.generatedAt}</p>
    </main>
  );
}
