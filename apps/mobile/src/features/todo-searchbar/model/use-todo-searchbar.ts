import { todoStore, useTodoState } from "@/entities/todo";

/** Search field state lives in the todo store, so the field needs no props. */
export function useTodoSearchBar() {
  const { query } = useTodoState();

  return {
    query,
    setQuery: (value: string) => todoStore.setQuery(value),
    clear: () => todoStore.setQuery(""),
  };
}
