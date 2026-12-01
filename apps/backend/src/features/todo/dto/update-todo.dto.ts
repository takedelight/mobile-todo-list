import { type } from "arktype";

import { TODO_PRIORITIES } from "../interfaces/todo.types";
import { IsoDueDate } from "./due-date.schema";

export const UpdateTodoDto = type({
  todo: {
    "title?": type("1 <= string <= 200").describe("1-200 characters"),
    "description?": type("string <= 1000").or("null").describe("up to 1000 characters"),
    "completed?": "boolean",
    "priority?": type.enumerated(...TODO_PRIORITIES),
    "dueDate?": IsoDueDate.or("null").describe("ISO 8601 date-time with a timezone (Z or ±hh:mm)"),
  },
})
  .onDeepUndeclaredKey("reject")
  .narrow(
    ({ todo }, ctx) => Object.keys(todo).length > 0 || ctx.mustBe("at least one field to update"),
  );

export type UpdateTodoDto = typeof UpdateTodoDto.infer;
