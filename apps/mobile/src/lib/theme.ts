import { Platform, type ViewStyle } from "react-native";

/**
 * Design tokens for the app. Kept in one place so screens stay on the same
 * rhythm instead of drifting into one-off hex values and paddings.
 */
export const colors = {
  ink: "#111111",
  inkSoft: "#666666",
  inkFaint: "#A3A3A3",
  paper: "#FFFFFF",
  surface: "#F5F5F5",
  line: "#EDEDED",
  accent: "#0560FD",
  accentDeep: "#0448BF",
  accentWash: "#EBF1FF",
  magenta: "#CC00FF",
  muted: "#6F6F6F",
} as const;

/** Avatar tints — warm, desaturated so they sit next to the blue, not fight it. */
export const avatarTints = {
  clay: "#B4552D",
  slate: "#46587A",
  olive: "#5F7050",
  brass: "#8A6A32",
  rust: "#C25E1F",
} as const;

export const fonts = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semibold: "Poppins-SemiBold",
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;

export const radius = {
  sm: 8,
  md: 10,
  lg: 18,
  pill: 999,
} as const;

export const shadows = {
  card:
    Platform.select<ViewStyle>({
      ios: {
        shadowColor: "#0B1B3A",
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
      },
      android: { elevation: 2 },
      default: {},
    }) ?? {},
  bar:
    Platform.select<ViewStyle>({
      ios: {
        shadowColor: "#0B1B3A",
        shadowOpacity: 0.08,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: -6 },
      },
      android: { elevation: 12 },
      default: {},
    }) ?? {},
  floating:
    Platform.select<ViewStyle>({
      ios: {
        shadowColor: "#0560FD",
        shadowOpacity: 0.3,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
      },
      android: { elevation: 8 },
      default: {},
    }) ?? {},
};
