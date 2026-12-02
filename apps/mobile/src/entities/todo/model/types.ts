import { colors } from "@/lib/theme";

export type TodoPriority = "low" | "medium" | "high";

export type TodoFilter = "all" | "active" | "completed";

/** Mirrors the `todo` row returned by the backend. */
export type Todo = {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  priority: TodoPriority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
};

export type NewTodoInput = {
  title: string;
  priority: TodoPriority;
  dueDate: string | null;
};

export const PRIORITY_ORDER: TodoPriority[] = ["high", "medium", "low"];

export const PRIORITY: Record<TodoPriority, { label: string; color: string }> = {
  high: { label: "High", color: colors.accent },
  medium: { label: "Medium", color: colors.magenta },
  low: { label: "Low", color: colors.muted },
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/** `12 Jan 2023`, in the device's local timezone. */
export function formatDate(value: string): string {
  const date = new Date(value);

  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function isOverdue(todo: Todo): boolean {
  return Boolean(todo.dueDate) && !todo.completed && new Date(todo.dueDate!).getTime() < Date.now();
}

/** Due date preset for the quick chips: `null` = no due date. */
export function dueDateFromPreset(days: number | null): string | null {
  if (days === null) return null;

  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(23, 59, 59, 0);

  return date.toISOString();
}
