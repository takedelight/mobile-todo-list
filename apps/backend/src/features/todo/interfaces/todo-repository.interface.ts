import type { NewTodoRow, UpdateTodoRow } from "./todo-row.interface";
import type { ITodo } from "./todo.types";

export interface TodoPagination {
  limit: number;
  offset: number;
}

export interface TodoPage {
  todos: ITodo[];
  total: number;
}

export interface TodoRepository {
  create(data: NewTodoRow): Promise<ITodo>;
  findById(id: string, userId: string): Promise<ITodo | null>;
  findMany(userId: string, pagination: TodoPagination): Promise<TodoPage>;
  update(id: string, userId: string, data: UpdateTodoRow): Promise<ITodo | null>;
  delete(id: string, userId: string): Promise<boolean>;
}
