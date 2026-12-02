import { useState } from "react";

import {
  dueDateFromPreset,
  todoStore,
  useTodoState,
  type TodoPriority,
} from "@/entities/todo";
import { toErrorMessage } from "@/lib/api";

/**
 * Everything the composer needs: open flag comes from the store, the form is
 * local to this feature. The page just renders `<TodoComposer />`.
 */
export function useTodoComposer() {
  const { isComposerOpen } = useTodoState();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TodoPriority>("high");
  const [duePreset, setDuePreset] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setTitle("");
    setPriority("high");
    setDuePreset(null);
    setError(null);
  };

  const close = () => {
    if (isSubmitting) return;

    reset();
    todoStore.closeComposer();
  };

  const submit = async () => {
    const trimmed = title.trim();

    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await todoStore.create({
        title: trimmed,
        priority,
        dueDate: dueDateFromPreset(duePreset),
      });
      reset();
    } catch (submitError) {
      setError(toErrorMessage(submitError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isOpen: isComposerOpen,
    title,
    setTitle,
    priority,
    setPriority,
    duePreset,
    setDuePreset,
    isSubmitting,
    error,
    canSubmit: title.trim().length > 0 && !isSubmitting,
    submit,
    close,
  };
}
