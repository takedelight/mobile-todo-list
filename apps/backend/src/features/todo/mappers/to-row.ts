import { type CreateTodoDto } from "../dto/create-todo.dto";
import { type UpdateTodoDto } from "../dto/update-todo.dto";
import { type NewTodoRow, type UpdateTodoRow } from "../interfaces/todo-row.interface";

export function toNewTodoRow(input: CreateTodoDto["todo"], userId: string): NewTodoRow {
  return {
    title: input.title,
    description: input.description ?? null,
    priority: input.priority ?? "medium",
    dueDate: input.dueDate ? new Date(input.dueDate) : null,
    userId,
  };
}

export function toUpdateTodoRow(input: UpdateTodoDto["todo"]): UpdateTodoRow {
  return {
    ...(input.title !== undefined && { title: input.title }),
    ...(input.description !== undefined && { description: input.description }),
    ...(input.completed !== undefined && { completed: input.completed }),
    ...(input.priority !== undefined && { priority: input.priority }),
    ...(input.dueDate !== undefined && {
      dueDate: input.dueDate ? new Date(input.dueDate) : null,
    }),
  };
}
