import { Elysia } from "elysia";

import { todoController } from "@/features/todo/controllers";
import { auth } from "@/lib";

const port = Number(process.env.APP_PORT ?? 3000);

const app = new Elysia()
  .mount(auth.handler)
  .use(todoController)
  .listen({ port, hostname: "0.0.0.0" });

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
