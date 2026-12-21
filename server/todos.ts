import "server-only";
import type { Todo } from "@/lib/types";

const todos: Todo[] = [
  { id: 1, title: "Next.jsを学ぶ", completed: true },
  { id: 2, title: "実行場所を分ける", completed: false },
];

export async function getTodos(): Promise<Todo[]> {
  return todos;
}

export async function createTodo(title: string): Promise<Todo> {
  const todo: Todo = { id: Date.now(), title, completed: false };
  todos.push(todo);
  return todo;
}
