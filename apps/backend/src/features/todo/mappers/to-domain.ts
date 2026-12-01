import type { TodoRow } from "../interfaces/todo-row.interface";
import type { ITodo } from "../interfaces/todo.types";

export function toDomain(row: TodoRow): ITodo {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    completed: row.completed,
    priority: row.priority,
    dueDate: row.dueDate,
    userId: row.userId,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
