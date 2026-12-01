import { Elysia } from "elysia";

import { auth } from "@/lib";

import { CreateTodoDto } from "../dto/create-todo.dto";
import { ListTodosQueryDto } from "../dto/list-todos-query.dto";
import { UpdateTodoDto } from "../dto/update-todo.dto";
import { TodoNotFoundError } from "../errors/todo-not-found.error";
import { todoService } from "../services";

export const todoController = new Elysia({ prefix: "/todos", name: "todo" })
  .resolve(async ({ request, status }) => {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return status(401, { error: "Unauthorized" });
    }

    return { userId: session.user.id };
  })
  .onError(({ error, status }) => {
    if (error instanceof TodoNotFoundError) {
      return status(404, { error: error.message, code: error.code });
    }
  })
  .post(
    "/",
    async ({ body, userId, status }) => status(201, await todoService.create(userId, body)),
    {
      body: CreateTodoDto,
    },
  )
  .get("/", async ({ query, userId }) => todoService.findAll(userId, query), {
    query: ListTodosQueryDto,
  })
  .get("/:id", async ({ params, userId }) => todoService.getById(params.id, userId))
  .patch("/:id", async ({ body, params, userId }) => todoService.update(params.id, userId, body), {
    body: UpdateTodoDto,
  })
  .delete("/:id", async ({ params, userId, status }) => {
    await todoService.delete(params.id, userId);

    return status(204);
  });
