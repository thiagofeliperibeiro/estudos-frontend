import { NextResponse } from 'next/server';
import type { Todo } from '../../../lib/types';

let todos: Todo[] = [
  { id: 1, title: 'Estudar cache invalidation' },
  { id: 2, title: 'Comparar optimistic update vs pessimistic update' }
];

export async function GET() {
  return NextResponse.json({ todos });
}

export async function POST(request: Request) {
  const body = (await request.json()) as { title?: string };
  const title = body.title?.trim();

  if (!title) {
    return NextResponse.json({ message: 'title obrigatorio' }, { status: 400 });
  }

  const todo: Todo = {
    id: Date.now(),
    title
  };

  todos = [todo, ...todos];

  return NextResponse.json({ todo }, { status: 201 });
}
