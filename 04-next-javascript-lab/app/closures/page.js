function makeCounter() {
  let count = 0;

  return function increment() {
    count += 1;
    return count;
  };
}

export default function ClosuresPage() {
  const counterA = makeCounter();
  const counterB = makeCounter();

  return (
    <main>
      <h1>Closures</h1>
      <p>Cada closure preserva seu escopo interno.</p>
      <ul>
        <li>counterA() = {counterA()}</li>
        <li>counterA() = {counterA()}</li>
        <li>counterB() = {counterB()}</li>
      </ul>
      <a href="/">Voltar</a>
    </main>
  );
}
