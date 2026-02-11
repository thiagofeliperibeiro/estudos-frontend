import ThisContextDemo from '../../components/ThisContextDemo';

export default function ThisContextPage() {
  return (
    <main>
      <h1>this, bind, call, apply</h1>
      <p>Erros de contexto sao comuns em callbacks e handlers.</p>
      <ThisContextDemo />
      <a href="/">Voltar</a>
    </main>
  );
}
