import type { CreateTodoDto } from "../dto/create-todo.dto";
import type { ListTodosQueryDto } from "../dto/list-todos-query.dto";
import type { TodoResponseDto, TodosResponseDto } from "../dto/todo-response.dto";
import type { UpdateTodoDto } from "../dto/update-todo.dto";
import { TodoNotFoundError } from "../errors/todo-not-found.error";
import type { TodoRepository } from "../interfaces/todo-repository.interface";
import { toTodoResponse, toTodosResponse } from "../mappers/to-response";
import { toNewTodoRow, toUpdateTodoRow } from "../mappers/to-row";
import { todoRepository } from "../repositories";

export class TodoService {
  constructor(private readonly repository: TodoRepository = todoRepository) {}

  async create(userId: string, { todo }: CreateTodoDto): Promise<TodoResponseDto> {
    const created = await this.repository.create(toNewTodoRow(todo, userId));

    return toTodoResponse(created);
  }

  async findAll(userId: string, { limit, offset }: ListTodosQueryDto): Promise<TodosResponseDto> {
    const { todos, total } = await this.repository.findMany(userId, { limit, offset });

    return toTodosResponse(todos, { total, limit, offset });
  }

  async getById(id: string, userId: string): Promise<TodoResponseDto> {
    const todo = await this.repository.findById(id, userId);

    if (!todo) {
      throw new TodoNotFoundError(id);
    }

    return toTodoResponse(todo);
  }

  async update(id: string, userId: string, input: UpdateTodoDto): Promise<TodoResponseDto> {
    const updated = await this.repository.update(id, userId, toUpdateTodoRow(input.todo));

    if (!updated) {
      throw new TodoNotFoundError(id);
    }

    return toTodoResponse(updated);
  }

  async delete(id: string, userId: string): Promise<void> {
    const deleted = await this.repository.delete(id, userId);

    if (!deleted) {
      throw new TodoNotFoundError(id);
    }
  }
}

export const todoService = new TodoService();
