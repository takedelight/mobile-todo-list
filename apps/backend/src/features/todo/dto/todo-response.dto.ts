import { type } from "arktype";

const TodoDto = type({
  id: "string",
  title: "string",
  description: "string | null",
  completed: "boolean",
  priority: "'low' | 'medium' | 'high'",
  dueDate: "string | null",
  createdAt: "string",
  updatedAt: "string",
});

export const TodoResponseDto = type({
  todo: TodoDto,
});

export type TodoResponseDto = typeof TodoResponseDto.infer;

export const TodosResponseDto = type({
  todos: TodoDto.array(),
  total: "number.integer >= 0",
  limit: "number.integer >= 1",
  offset: "number.integer >= 0",
});

export type TodosResponseDto = typeof TodosResponseDto.infer;
