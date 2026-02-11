import EventLoopDemo from '../../components/EventLoopDemo';

export default function EventLoopPage() {
  return (
    <main>
      <h1>Event Loop</h1>
      <p>Microtasks (Promises) rodam antes de macrotasks (setTimeout).</p>
      <EventLoopDemo />
      <a href="/">Voltar</a>
    </main>
  );
}
