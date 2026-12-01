import { and, count, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { todo } from "@/db/schema/todo.schema";

import type {
  TodoPage,
  TodoPagination,
  TodoRepository,
} from "../interfaces/todo-repository.interface";
import type { NewTodoRow, UpdateTodoRow } from "../interfaces/todo-row.interface";
import type { ITodo } from "../interfaces/todo.types";
import { toDomain } from "../mappers/to-domain";

type Database = typeof db;

export class DrizzleTodoRepository implements TodoRepository {
  constructor(private readonly database: Database = db) {}

  async create(data: NewTodoRow): Promise<ITodo> {
    const [row] = await this.database.insert(todo).values(data).returning();

    return toDomain(row);
  }

  async findById(id: string, userId: string): Promise<ITodo | null> {
    const [row] = await this.database
      .select()
      .from(todo)
      .where(and(eq(todo.id, id), eq(todo.userId, userId)))
      .limit(1);

    return row ? toDomain(row) : null;
  }

  async findMany(userId: string, { limit, offset }: TodoPagination): Promise<TodoPage> {
    const [rows, [totalRow]] = await Promise.all([
      this.database
        .select()
        .from(todo)
        .where(eq(todo.userId, userId))
        .orderBy(desc(todo.createdAt))
        .limit(limit)
        .offset(offset),
      this.database.select({ total: count() }).from(todo).where(eq(todo.userId, userId)),
    ]);

    return {
      todos: rows.map(toDomain),
      total: totalRow?.total ?? 0,
    };
  }

  async update(id: string, userId: string, data: UpdateTodoRow): Promise<ITodo | null> {
    const [row] = await this.database
      .update(todo)
      .set(data)
      .where(and(eq(todo.id, id), eq(todo.userId, userId)))
      .returning();

    return row ? toDomain(row) : null;
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const deleted = await this.database
      .delete(todo)
      .where(and(eq(todo.id, id), eq(todo.userId, userId)))
      .returning({ id: todo.id });

    return deleted.length > 0;
  }
}

export const todoRepository: TodoRepository = new DrizzleTodoRepository();
