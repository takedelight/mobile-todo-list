import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { TodoCard } from "@/entities/todo";
import { colors, fonts, radius, space } from "@/lib/theme";

import { EMPTY_COPY } from "../model/const/empty-copy";
import { useTodoList } from "../model/use-todo-list";

const Separator = () => <View style={styles.separator} />;

export const TodoList = () => {
  const {
    todos,
    isLoading,
    error,
    isRefreshing,
    filter,
    query,
    isEmpty,
    retry,
    refresh,
    signIn,
  } = useTodoList();

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <View style={styles.emptyIcon}>
          <Ionicons
            name={error.unauthorized ? "lock-closed-outline" : "cloud-offline-outline"}
            size={22}
            color={colors.inkFaint}
          />
        </View>
        <Text style={styles.emptyTitle}>Can&apos;t load tasks</Text>
        <Text style={styles.emptyHint}>{error.message}</Text>
        <Pressable
          onPress={error.unauthorized ? signIn : retry}
          accessibilityRole="button"
          style={({ pressed }) => [styles.retry, pressed && styles.pressed]}
        >
          <Text style={styles.retryText}>{error.unauthorized ? "Sign in" : "Try again"}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <TodoCard todo={item} />}
      ItemSeparatorComponent={Separator}
      style={styles.list}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={() => void refresh()}
          tintColor={colors.accent}
          colors={[colors.accent]}
        />
      }
      ListEmptyComponent={
        isEmpty ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name={filter === "completed" ? "checkmark-done-outline" : "file-tray-outline"}
                size={22}
                color={colors.inkFaint}
              />
            </View>
            <Text style={styles.emptyTitle}>
              {query.trim() ? "No tasks match" : EMPTY_COPY[filter].title}
            </Text>
            <Text style={styles.emptyHint}>
              {query.trim() ? "Try a different word." : EMPTY_COPY[filter].hint}
            </Text>
          </View>
        ) : undefined
      }
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  content: {
    paddingHorizontal: space.xl,
    paddingTop: space.lg,
    paddingBottom: 140,
    flexGrow: 1,
  },
  separator: {
    height: space.md,
  },
  center: {
    flex: 1,
    paddingHorizontal: space.xl,
    paddingBottom: 120,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  empty: {
    paddingTop: 56,
    alignItems: "center",
    gap: 6,
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: space.sm,
  },
  emptyTitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
    color: colors.ink,
  },
  emptyHint: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
    color: colors.inkFaint,
    textAlign: "center",
  },
  retry: {
    marginTop: space.md,
    height: 40,
    paddingHorizontal: space.xl,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
  },
  retryText: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    lineHeight: 18,
    color: colors.ink,
  },
  pressed: {
    opacity: 0.85,
  },
});
