'use client';

import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
  type UseMutateFunction
} from '@tanstack/react-query';
import { useState } from 'react';
import type { Todo } from '../lib/types';

async function fetchTodos(): Promise<Todo[]> {
  // Leitura sempre atual para facilitar visualizacao de invalidacao/rollback no lab.
  const response = await fetch('/api/todos', { cache: 'no-store' });
  const payload = (await response.json()) as { todos: Todo[] };
  return payload.todos;
}

async function createTodo(title: string): Promise<Todo> {
  const response = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });

  if (!response.ok) {
    throw new Error('Falha ao criar item');
  }

  const payload = (await response.json()) as { todo: Todo };
  return payload.todo;
}

type MutationContext = {
  previousTodos?: Todo[];
};

function optimisticUpdate(
  client: QueryClient,
  title: string,
  mutate: UseMutateFunction<Todo, Error, string, MutationContext>
) {
  // Atualiza UI antes da resposta do servidor para reduzir latencia percebida.
  mutate(title, {
    onMutate: async (newTitle) => {
      await client.cancelQueries({ queryKey: ['todos'] });
      const previousTodos = client.getQueryData<Todo[]>(['todos']);

      client.setQueryData<Todo[]>(['todos'], (current = []) => [
        { id: -Date.now(), title: `${newTitle} (otimista)` },
        ...current
      ]);

      return { previousTodos };
    },
    onError: (_error, _variables, context) => {
      // Rollback em caso de erro para restaurar estado consistente.
      if (context?.previousTodos) {
        client.setQueryData(['todos'], context.previousTodos);
      }
    },
    onSettled: () => {
      // Sincroniza estado final com fonte de verdade no servidor.
      client.invalidateQueries({ queryKey: ['todos'] });
    }
  });
}

export default function TodoApp() {
  const [title, setTitle] = useState('');
  const client = useQueryClient();

  const todosQuery = useQuery({ queryKey: ['todos'], queryFn: fetchTodos });

  const createMutation = useMutation<Todo, Error, string, MutationContext>({
    mutationFn: createTodo
  });

  return (
    <section>
      <h2>Todos</h2>
      <p>Fluxo com query + mutation otimista + invalidacao.</p>

      <input
        placeholder="Novo item"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button
        type="button"
        onClick={() => {
          const value = title.trim();
          if (!value) return;
          optimisticUpdate(client, value, createMutation.mutate);
          setTitle('');
        }}
      >
        Adicionar
      </button>

      {todosQuery.isLoading ? <p>Carregando...</p> : null}
      {todosQuery.error ? <p>Erro ao carregar lista</p> : null}

      <ul>
        {(todosQuery.data || []).map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </section>
  );
}
