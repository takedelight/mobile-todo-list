import { todoStore } from "@/entities/todo";

/** Opens the composer. Any component can use it — no callback props. */
export function useTodoCreate() {
  return {
    openComposer: () => todoStore.openComposer(),
  };
}
