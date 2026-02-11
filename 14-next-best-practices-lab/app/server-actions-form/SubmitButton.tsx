'use client';

import { useFormStatus } from 'react-dom';

export default function SubmitButton() {
  // useFormStatus conecta o botao ao estado pendente da action atual.
  const { pending } = useFormStatus();

  return (
    <button type="submit" aria-disabled={pending}>
      {pending ? 'Salvando...' : 'Salvar anotacao'}
    </button>
  );
}
