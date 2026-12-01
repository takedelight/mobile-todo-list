export class TodoNotFoundError extends Error {
  readonly code = "TODO_NOT_FOUND";

  constructor(readonly todoId: string) {
    super(`Todo "${todoId}" not found`);
    this.name = "TodoNotFoundError";
  }
}
