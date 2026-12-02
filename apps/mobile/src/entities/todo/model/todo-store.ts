import { ApiError, toErrorMessage } from "@/lib/api";

import { createTodo, fetchTodos, removeTodo, updateTodoCompleted } from "../api/todo-api";
import type { NewTodoInput, Todo, TodoFilter } from "./types";

type TodoStatus = "idle" | "loading" | "ready" | "error";

export type TodoError = { message: string; unauthorized: boolean };

export type TodoState = {
  todos: Todo[];
  status: TodoStatus;
  error: TodoError | null;
  filter: TodoFilter;
  query: string;
  isComposerOpen: boolean;
};

const initialState: TodoState = {
  todos: [],
  status: "idle",
  error: null,
  filter: "all",
  query: "",
  isComposerOpen: false,
};

let state = initialState;
let isLoading = false;

const listeners = new Set<() => void>();

function setState(patch: Partial<TodoState>) {
  state = { ...state, ...patch };

  for (const listener of listeners) listener();
}

function patchTodo(id: string, patch: Partial<Todo>) {
  setState({
    todos: state.todos.map((todo) => (todo.id === id ? { ...todo, ...patch } : todo)),
  });
}

function describeError(error: unknown): TodoError {
  return {
    message: toErrorMessage(error),
    unauthorized: error instanceof ApiError && error.status === 401,
  };
}

/**
 * Module store instead of React context: every widget subscribes on its own
 * and pulls the actions it needs. No props travel down the tree.
 */
export const todoStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },

  getSnapshot(): TodoState {
    return state;
  },

  async load() {
    if (isLoading) return;

    isLoading = true;
    setState({ status: "loading", error: null });

    try {
      const todos = await fetchTodos();
      setState({ todos, status: "ready", error: null });
    } catch (error) {
      setState({ status: "error", error: describeError(error) });
    } finally {
      isLoading = false;
    }
  },

  async refresh() {
    const todos = await fetchTodos();
    setState({ todos, status: "ready", error: null });
  },

  failSession() {
    setState({
      status: "error",
      error: { message: "Couldn't restore your session.", unauthorized: true },
    });
  },

  async create(input: NewTodoInput) {
    const created = await createTodo(input);

    setState({
      todos: [created, ...state.todos],
      status: "ready",
      error: null,
      filter: "all",
      query: "",
      isComposerOpen: false,
    });

    return created;
  },

  async toggle(id: string) {
    const todo = state.todos.find((item) => item.id === id);
    if (!todo) return;

    const nextCompleted = !todo.completed;

    patchTodo(id, { completed: nextCompleted });

    try {
      const updated = await updateTodoCompleted(id, nextCompleted);
      patchTodo(id, updated);
    } catch (error) {
      patchTodo(id, todo);
      throw error;
    }
  },

  async remove(id: string) {
    const index = state.todos.findIndex((item) => item.id === id);
    const removed = state.todos[index];
    if (index < 0 || !removed) return;

    setState({ todos: state.todos.filter((item) => item.id !== id) });

    try {
      await removeTodo(id);
    } catch (error) {
      const restored = [...state.todos];
      restored.splice(index, 0, removed);
      setState({ todos: restored });
      throw error;
    }
  },

  setFilter(filter: TodoFilter) {
    setState({ filter });
  },

  setQuery(query: string) {
    setState({ query });
  },

  openComposer() {
    setState({ isComposerOpen: true });
  },

  closeComposer() {
    setState({ isComposerOpen: false });
  },

  reset() {
    state = initialState;

    for (const listener of listeners) listener();
  },
};

/** The only place that knows how the visible list is derived. */
export function selectVisibleTodos(snapshot: TodoState): Todo[] {
  const needle = snapshot.query.trim().toLowerCase();

  return snapshot.todos.filter((todo) => {
    if (snapshot.filter === "active" && todo.completed) return false;
    if (snapshot.filter === "completed" && !todo.completed) return false;
    if (!needle) return true;

    return (
      todo.title.toLowerCase().includes(needle) ||
      (todo.description ?? "").toLowerCase().includes(needle)
    );
  });
}
