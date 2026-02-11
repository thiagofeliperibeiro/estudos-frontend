'use server';

import { revalidatePath } from 'next/cache';

type Note = {
  id: string;
  title: string;
  createdAt: string;
};

let notes: Note[] = [
  {
    id: 'n1',
    title: 'Definir criterio de cache por dominio',
    createdAt: new Date().toISOString()
  }
];

export async function getNotes() {
  // Em cenarios reais, esta leitura viria de banco/servico.
  return notes;
}

export async function addNoteAction(formData: FormData) {
  // Server Action recebe FormData direto do form sem endpoint manual explicito.
  const rawTitle = formData.get('title');

  if (typeof rawTitle !== 'string') {
    return { ok: false, message: 'title invalido' };
  }

  const title = rawTitle.trim();

  // BOA PRATICA: validar entrada no servidor mesmo se ja validou no client.
  if (title.length < 5) {
    return { ok: false, message: 'minimo de 5 caracteres' };
  }

  notes = [
    {
      id: crypto.randomUUID(),
      title,
      createdAt: new Date().toISOString()
    },
    ...notes
  ];

  // BOA PRATICA: revalidar apenas o caminho impactado pela mutacao.
  revalidatePath('/server-actions-form');

  return { ok: true, message: 'anotacao criada' };
}
