import { addNoteAction, getNotes } from './actions';

export default async function ActionsPage() {
  const notes = await getNotes();

  return (
    <main>
      <h1>Server Actions</h1>
      <p>Formulario envia dados direto para funcao no servidor.</p>

      <form action={addNoteAction} className="card">
        <label htmlFor="note">Nova anotacao</label>
        <br />
        <input id="note" name="note" type="text" placeholder="Ex: validar edge runtime" />
        <button type="submit">Salvar</button>
      </form>

      <ul className="list">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>

      <a href="/">Voltar</a>
    </main>
  );
}
