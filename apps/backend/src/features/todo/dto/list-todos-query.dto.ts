import { type } from "arktype";

const Limit = type("string.numeric.parse")
  .pipe((value) => value, type("1 <= number.integer <= 100"))
  .default("20");

const Offset = type("string.numeric.parse")
  .pipe((value) => value, type("number.integer >= 0"))
  .default("0");

export const ListTodosQueryDto = type({
  limit: Limit,
  offset: Offset,
}).onUndeclaredKey("reject");

export type ListTodosQueryDto = typeof ListTodosQueryDto.infer;
