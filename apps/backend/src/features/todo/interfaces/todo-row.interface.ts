import type { InferInsertModel, InferSelectModel } from "drizzle-orm";

import { type todo } from "@/db/schema/todo.schema";

export type TodoRow = InferSelectModel<typeof todo>;
export type NewTodoRow = InferInsertModel<typeof todo>;

export type UpdateTodoRow = Partial<
  Pick<NewTodoRow, "title" | "description" | "completed" | "priority" | "dueDate">
>;
