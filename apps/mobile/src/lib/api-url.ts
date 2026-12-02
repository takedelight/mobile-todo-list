import Constants from "expo-constants";
import { Platform } from "react-native";

const DEFAULT_API_PORT = 3000;

/**
 * Host running the backend, as seen from the current JS runtime:
 * - web / iOS simulator share the host network -> localhost works
 * - Android emulator -> 10.0.2.2 is its alias for the host machine
 * - physical device -> needs the LAN IP of the dev machine, which Metro knows
 */
function resolveDevHost(): string {
  const metroHost = Constants.expoConfig?.hostUri ?? Constants.expoGoConfig?.debuggerHost;
  const host = metroHost?.split(":")[0];

  if (host && host !== "localhost" && host !== "127.0.0.1") {
    return host;
  }

  return Platform.OS === "android" ? "10.0.2.2" : "localhost";
}

function resolveApiBaseUrl(): string {
  const explicit = process.env.EXPO_PUBLIC_API_URL?.trim();

  // `localhost` from a phone/emulator points at the device itself, never at the
  // dev machine, so treat it as "not configured" on native.
  if (explicit && !(Platform.OS !== "web" && /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(explicit))) {
    return explicit.replace(/\/+$/, "");
  }

  const port = process.env.EXPO_PUBLIC_API_PORT ?? DEFAULT_API_PORT;

  return `http://${resolveDevHost()}:${port}`;
}

export const API_BASE_URL = resolveApiBaseUrl();
