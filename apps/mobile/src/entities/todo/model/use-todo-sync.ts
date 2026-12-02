import { useEffect } from "react";

import { useCurrentUser } from "@/entities/user";

import { todoStore } from "./todo-store";

/** Loads the list once per signed-in user. Called by the page, not by widgets. */
export function useTodoSync() {
  const { userId, isSessionError } = useCurrentUser();

  useEffect(() => {
    if (isSessionError) {
      todoStore.failSession();
      return;
    }

    if (!userId) return;

    void todoStore.load();
  }, [userId, isSessionError]);
}
