import { useMemo } from "react";

import { selectVisibleTodos, todoStore, useTodoState, type TodoFilter } from "@/entities/todo";

export function useTodoToolbar() {
  const state = useTodoState();

  const count = useMemo(() => selectVisibleTodos(state).length, [state]);

  return {
    filter: state.filter,
    count,
    setFilter: (filter: TodoFilter) => todoStore.setFilter(filter),
  };
}
