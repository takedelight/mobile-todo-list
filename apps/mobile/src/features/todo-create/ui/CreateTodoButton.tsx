import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet } from "react-native";

import { colors, radius, shadows } from "@/lib/theme";

import { useTodoCreate } from "../model/use-todo-create";

export const CreateTodoButton = () => {
  const { openComposer } = useTodoCreate();

  return (
    <Pressable
      onPress={openComposer}
      accessibilityRole="button"
      accessibilityLabel="New task"
      style={({ pressed }) => [styles.fab, pressed && styles.pressed]}
    >
      <Ionicons name="add" size={30} color={colors.paper} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  fab: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.floating,
  },
  pressed: {
    backgroundColor: colors.accentDeep,
    transform: [{ scale: 0.96 }],
  },
});
