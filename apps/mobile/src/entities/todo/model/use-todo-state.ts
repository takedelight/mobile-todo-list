import { useSyncExternalStore } from "react";

import { todoStore, type TodoState } from "./todo-store";

/** Subscribes a component to the todo store. No provider, no props. */
export function useTodoState(): TodoState {
  return useSyncExternalStore(todoStore.subscribe, todoStore.getSnapshot, todoStore.getSnapshot);
}
