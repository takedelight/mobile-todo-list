import { type TodoPriority, TODO_PRIORITIES } from "@/db/schema/todo.schema";

export type { TodoPriority };
export { TODO_PRIORITIES };

export interface ITodo {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  priority: TodoPriority;
  dueDate: Date | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}
