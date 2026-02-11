import { addNoteAction, getNotes } from './actions';
import SubmitButton from './SubmitButton';

export default async function ServerActionsFormPage() {
  // Leitura no server component: evita expor fetch inicial no cliente sem necessidade.
  const notes = await getNotes();

  return (
    <main>
      <h1>Server Actions + Validacao</h1>
      <p>
        Boa pratica para mutacoes simples no App Router: usar Server Actions com validacao no servidor.
      </p>
      <p>
        Use quando a mutacao pertence ao proprio app Next e voce quer reduzir boilerplate de endpoint.
      </p>

      <form action={addNoteAction} className="card">
        <label htmlFor="title">Nova anotacao de arquitetura</label>
        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input id="title" name="title" placeholder="Ex: usar revalidate por dominio" />
          <SubmitButton />
        </div>
      </form>

      <section className="card">
        <h2>Anotacoes</h2>
        <ul>
          {notes.map((note) => (
            <li key={note.id}>
              {note.title} <small>({note.createdAt})</small>
            </li>
          ))}
        </ul>
      </section>

      <p>
        <a href="/">Voltar</a>
      </p>
    </main>
  );
}
