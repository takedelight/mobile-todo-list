import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { UserAvatar } from "@/entities/user";
import { colors, fonts, radius, space } from "@/lib/theme";

import { useHeader } from "../model/use-header";

export const Header = () => {
  const { name, initials, handleSignOut } = useHeader();

  return (
    <View style={styles.header}>
      <View style={styles.identity}>
        <UserAvatar initials={initials} size={40} />

        <View style={styles.greeting}>
          <Text style={styles.hello}>Hello</Text>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={handleSignOut}
        accessibilityRole="button"
        accessibilityLabel="Account menu"
        style={({ pressed }) => [styles.menuButton, pressed && styles.pressed]}
      >
        <Ionicons name="menu" size={20} color={colors.ink} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: space.xl,
    paddingTop: space.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  identity: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
  },
  greeting: {
    gap: 1,
  },
  hello: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.inkFaint,
  },
  name: {
    fontFamily: fonts.semibold,
    fontSize: 17,
    lineHeight: 24,
    color: colors.ink,
  },
  menuButton: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.85,
  },
});
