import { StyleSheet, Text, View } from "react-native";

import { avatarTints, fonts } from "@/lib/theme";

type UserAvatarProps = {
  initials: string;
  size?: number;
  color?: string;
};

export function UserAvatar({ initials, size = 40, color = avatarTints.rust }: UserAvatarProps) {
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
      ]}
    >
      <Text style={[styles.initials, { fontSize: Math.round(size * 0.38) }]} numberOfLines={1}>
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    fontFamily: fonts.semibold,
    color: "#FFFFFF",
    includeFontPadding: false,
  },
});
