import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

import { colors, fonts, radius, space } from "@/lib/theme";

import { useTodoSearchBar } from "../model/use-todo-searchbar";

export const TodoSearchBar = () => {
  const { query, setQuery, clear } = useTodoSearchBar();

  return (
    <View style={styles.search}>
      <Ionicons name="search" size={18} color={colors.inkFaint} />
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Find your task here..."
        placeholderTextColor={colors.inkFaint}
        style={styles.searchInput}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel="Search tasks"
      />
      {query.length > 0 ? (
        <Pressable
          onPress={clear}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <Ionicons name="close-circle" size={16} color={colors.inkFaint} />
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  search: {
    marginTop: space.lg,
    marginHorizontal: space.xl,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: space.md + 2,
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.ink,
    paddingVertical: 0,
  },
});
