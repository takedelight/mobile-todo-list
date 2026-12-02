import { Alert } from "react-native";

import { toErrorMessage } from "@/lib/api";

import { todoStore } from "./todo-store";
import type { Todo } from "./types";

/** Actions of a single card. The card owns them, the list passes no callbacks. */
export function useTodoCard(todo: Todo) {
  const handleToggle = () => {
    void todoStore.toggle(todo.id).catch((error: unknown) => {
      Alert.alert("Couldn't update the task", toErrorMessage(error));
    });
  };

  const handleMenu = () => {
    Alert.alert("Delete task", `"${todo.title}" will be removed.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          void todoStore.remove(todo.id).catch((error: unknown) => {
            Alert.alert("Couldn't delete the task", toErrorMessage(error));
          });
        },
      },
    ]);
  };

  return { handleToggle, handleMenu };
}
