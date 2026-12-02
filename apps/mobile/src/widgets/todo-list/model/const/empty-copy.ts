import type { TodoFilter } from "@/entities/todo";

export const EMPTY_COPY: Record<TodoFilter, { title: string; hint: string }> = {
  all: {
    title: "No tasks yet",
    hint: "Add your first one with the + button.",
  },
  active: {
    title: "All caught up",
    hint: "Nothing left on the list.",
  },
  completed: {
    title: "Nothing completed yet",
    hint: "Finished tasks land here.",
  },
};
