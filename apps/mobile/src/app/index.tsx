import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTodoSync } from "@/entities/todo";
import { useRequireSession } from "@/entities/user";
import { TodoComposer } from "@/features/todo-composer";
import { TodoSearchBar } from "@/features/todo-searchbar";
import { colors } from "@/lib/theme";
import { BottomBar } from "@/widgets/bottom-bar";
import { Header } from "@/widgets/header";
import { TodoList } from "@/widgets/todo-list";
import { TodoToolbar } from "@/widgets/todo-toolbar";

export default function HomePage() {
  useRequireSession();
  useTodoSync();

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <Header />
      <TodoSearchBar />
      <TodoToolbar />
      <TodoList />
      <BottomBar />
      <TodoComposer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
});
