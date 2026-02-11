'use server';

import { revalidatePath } from 'next/cache';

let notes = ['Estudar cache no App Router', 'Comparar SSR vs ISR em producao'];

export async function getNotes() {
  return notes;
}

export async function addNoteAction(formData: FormData) {
  const value = formData.get('note');

  if (typeof value === 'string') {
    const sanitized = value.trim();
    if (sanitized.length > 0) {
      notes = [sanitized, ...notes];
      revalidatePath('/actions');
    }
  }
}
