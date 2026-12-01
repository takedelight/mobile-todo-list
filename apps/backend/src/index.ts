import { Elysia } from "elysia";

import { todoController } from "@/features/todo/controllers";
import { auth } from "@/lib";

const app = new Elysia().mount(auth.handler).use(todoController).listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
