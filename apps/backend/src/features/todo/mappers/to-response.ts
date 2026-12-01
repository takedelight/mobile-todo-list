import { type TodoResponseDto, type TodosResponseDto } from "../dto/todo-response.dto";
import { type ITodo } from "../interfaces/todo.types";

type TodoItemDto = TodoResponseDto["todo"];

function toTodoItem(todo: ITodo): TodoItemDto {
  return {
    id: todo.id,
    title: todo.title,
    description: todo.description,
    completed: todo.completed,
    priority: todo.priority,
    dueDate: todo.dueDate ? todo.dueDate.toISOString() : null,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt.toISOString(),
  };
}

export function toTodoResponse(todo: ITodo): TodoResponseDto {
  return { todo: toTodoItem(todo) };
}

export function toTodosResponse(
  todos: ITodo[],
  meta: { total: number; limit: number; offset: number },
): TodosResponseDto {
  return {
    todos: todos.map(toTodoItem),
    total: meta.total,
    limit: meta.limit,
    offset: meta.offset,
  };
}
