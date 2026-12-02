import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts, radius, space } from "@/lib/theme";

import { TABS } from "../model/const/tabs";
import { useTodoToolbar } from "../model/use-todo-toolbar";

export const TodoToolbar = () => {
  const { filter, count, setFilter } = useTodoToolbar();

  return (
    <View>
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle} numberOfLines={1}>
          Your Task
        </Text>
        <Text style={styles.sectionCount} numberOfLines={1}>
          {count} {count === 1 ? "task" : "tasks"}
        </Text>
      </View>

      <View style={styles.row}>
        {TABS.map((tab) => {
          const isActive = tab.key === filter;

          return (
            <Pressable
              key={tab.key}
              onPress={() => setFilter(tab.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              style={({ pressed }) => [
                styles.pill,
                isActive ? styles.pillActive : styles.pillIdle,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.label, isActive ? styles.labelActive : styles.labelIdle]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionRow: {
    marginTop: space.xl + 2,
    marginHorizontal: space.xl,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
  },
  sectionTitle: {
    flexShrink: 1,
    fontFamily: fonts.semibold,
    fontSize: 17,
    lineHeight: 24,
    color: colors.ink,
  },
  sectionCount: {
    flexShrink: 0,
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.inkFaint,
  },
  row: {
    marginTop: space.md,
    marginHorizontal: space.xl,
    flexDirection: "row",
    gap: space.sm,
  },
  pill: {
    height: 38,
    paddingHorizontal: space.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pillActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  pillIdle: {
    backgroundColor: colors.paper,
    borderColor: colors.line,
  },
  label: {
    fontSize: 12,
    lineHeight: 18,
  },
  labelActive: {
    fontFamily: fonts.semibold,
    color: colors.paper,
  },
  labelIdle: {
    fontFamily: fonts.medium,
    color: colors.inkSoft,
  },
  pressed: {
    opacity: 0.85,
  },
});
