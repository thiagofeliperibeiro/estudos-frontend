import { unstable_noStore as noStore } from 'next/cache';
import { headers } from 'next/headers';
import { getServerNow } from '../../lib/data';

export default async function SsrPage() {
  noStore();
  const requestHeaders = headers();
  const serverNow = await getServerNow();

  return (
    <main>
      <h1>SSR</h1>
      <p>Essa pagina renderiza no servidor em toda requisicao.</p>
      <p>
        <span className="badge">Server</span> Render em: <strong>{serverNow}</strong>
      </p>
      <p>
        User-Agent detectado no servidor: <code>{(await requestHeaders).get('user-agent') || 'n/a'}</code>
      </p>
      <a href="/">Voltar</a>
    </main>
  );
}
