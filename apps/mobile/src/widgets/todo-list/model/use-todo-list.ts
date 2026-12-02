import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert } from "react-native";

import { selectVisibleTodos, todoStore, useTodoState } from "@/entities/todo";
import { toErrorMessage } from "@/lib/api";

const retry = () => {
  void todoStore.load();
};

export function useTodoList() {
  const router = useRouter();
  const state = useTodoState();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const todos = useMemo(() => selectVisibleTodos(state), [state]);
  const isLoading = state.status === "idle" || state.status === "loading";
  const error = state.status === "error" ? state.error : null;

  const refresh = async () => {
    setIsRefreshing(true);

    try {
      await todoStore.refresh();
    } catch (refreshError) {
      Alert.alert("Couldn't refresh", toErrorMessage(refreshError));
    } finally {
      setIsRefreshing(false);
    }
  };

  return {
    todos,
    isLoading,
    error,
    isRefreshing,
    filter: state.filter,
    query: state.query,
    isEmpty: !isLoading && !error && todos.length === 0,
    retry,
    refresh,
    signIn: () => router.replace("/auth/sign-in"),
  };
}
