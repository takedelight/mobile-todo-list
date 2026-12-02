import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts, radius, shadows, space } from "@/lib/theme";

import { useTodoCard } from "../model/use-todo-card";
import { formatDate, isOverdue, PRIORITY, type Todo } from "../model/types";

type Props = {
  todo: Todo;
};

export function TodoCard({ todo }: Props) {
  const { handleMenu, handleToggle } = useTodoCard(todo);

  const priority = PRIORITY[todo.priority];
  const overdue = isOverdue(todo);
  const dueColor = overdue ? "#D92D20" : colors.ink;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={[styles.title, todo.completed && styles.titleDone]} numberOfLines={2}>
          {todo.title}
        </Text>

        <Pressable
          onPress={handleMenu}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Options for ${todo.title}`}
          style={({ pressed }) => [styles.more, pressed && styles.pressed]}
        >
          <Ionicons name="ellipsis-horizontal" size={16} color={colors.ink} />
        </Pressable>
      </View>

      {todo.description ? (
        <Text style={styles.description} numberOfLines={2}>
          {todo.description}
        </Text>
      ) : null}

      <View style={styles.metaRow}>
        <View style={styles.meta}>
          <Ionicons name="calendar-outline" size={13} color={colors.ink} />
          <Text style={styles.metaText}>{formatDate(todo.createdAt)}</Text>
        </View>

        <View style={styles.meta}>
          <Ionicons name="flag-outline" size={13} color={dueColor} />
          <Text style={[styles.metaText, overdue && styles.metaOverdue]}>
            {todo.dueDate ? formatDate(todo.dueDate) : "No due date"}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Pressable
          onPress={handleToggle}
          hitSlop={6}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: todo.completed }}
          accessibilityLabel={todo.completed ? "Mark as active" : "Mark as done"}
          style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
        >
          <Ionicons
            name={todo.completed ? "checkmark-circle" : "ellipse-outline"}
            size={18}
            color={todo.completed ? colors.accent : colors.inkFaint}
          />
          <Text style={[styles.toggleText, todo.completed && styles.toggleTextDone]}>
            {todo.completed ? "Completed" : "Mark done"}
          </Text>
        </Pressable>

        <View style={[styles.badge, { backgroundColor: priority.color }]}>
          <Text style={styles.badgeText}>{priority.label}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: space.lg,
    ...shadows.card,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: space.sm,
  },
  title: {
    flex: 1,
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  titleDone: {
    color: "#8A8A8A",
    textDecorationLine: "line-through",
  },
  more: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  description: {
    marginTop: 6,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
    color: "#7C7C7C",
  },
  metaRow: {
    marginTop: space.md,
    flexDirection: "row",
    alignItems: "center",
    gap: space.lg + 2,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: "#7C7C7C",
  },
  metaOverdue: {
    color: "#D92D20",
  },
  footer: {
    marginTop: space.md + 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  toggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    height: 30,
  },
  toggleText: {
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 16,
    color: colors.inkSoft,
  },
  toggleTextDone: {
    color: colors.accent,
  },
  badge: {
    height: 26,
    paddingHorizontal: space.lg - 2,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    lineHeight: 16,
    color: colors.paper,
  },
  pressed: {
    opacity: 0.8,
  },
});
