import { apiRequest } from "@/lib/api";

import type { NewTodoInput, Todo } from "../model/types";

type TodosResponse = {
  todos: Todo[];
  total: number;
  limit: number;
  offset: number;
};

type TodoResponse = { todo: Todo };

export async function fetchTodos(signal?: AbortSignal): Promise<Todo[]> {
  const data = await apiRequest<TodosResponse>("/todos?limit=100", { signal });

  return data.todos;
}

export async function createTodo(input: NewTodoInput): Promise<Todo> {
  const data = await apiRequest<TodoResponse>("/todos", {
    method: "POST",
    body: { todo: input },
  });

  return data.todo;
}

export async function updateTodoCompleted(id: string, completed: boolean): Promise<Todo> {
  const data = await apiRequest<TodoResponse>(`/todos/${id}`, {
    method: "PATCH",
    body: { todo: { completed } },
  });

  return data.todo;
}

export async function removeTodo(id: string): Promise<void> {
  await apiRequest<void>(`/todos/${id}`, { method: "DELETE" });
}
