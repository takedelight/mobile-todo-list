import { type } from "arktype";

import { TODO_PRIORITIES } from "../interfaces/todo.types";
import { IsoDueDate } from "./due-date.schema";

export const CreateTodoDto = type({
  todo: {
    title: type("1 <= string <= 200").describe("1-200 characters"),
    "description?": type("string <= 1000").or("null").describe("up to 1000 characters"),
    "priority?": type.enumerated(...TODO_PRIORITIES),
    "dueDate?": IsoDueDate.or("null").describe("ISO 8601 date-time with a timezone (Z or ±hh:mm)"),
  },
}).onDeepUndeclaredKey("reject");

export type CreateTodoDto = typeof CreateTodoDto.infer;
