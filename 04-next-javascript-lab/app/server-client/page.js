import ServerClientWidget from '../../components/ServerClientWidget';

async function getServerData() {
  return {
    renderedAt: new Date().toISOString()
  };
}

export default async function ServerClientPage() {
  const serverData = await getServerData();

  return (
    <main>
      <h1>Server vs Client</h1>
      <p>Dados no server component: {serverData.renderedAt}</p>
      <ServerClientWidget />
      <a href="/">Voltar</a>
    </main>
  );
}
