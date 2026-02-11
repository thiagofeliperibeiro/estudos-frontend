import ClientCounter from '../../components/ClientCounter';
import LiveClock from '../../components/LiveClock';
import { getServerNow } from '../../lib/data';

export default async function HybridPage() {
  const serverNow = await getServerNow();

  return (
    <main>
      <h1>Hybrid Rendering</h1>
      <p>Pagina combina server components com ilhas client-side.</p>
      <p>
        <span className="badge">Server</span> Hora de render no servidor: <strong>{serverNow}</strong>
      </p>
      <LiveClock />
      <ClientCounter />
      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
