import { useRouter } from "expo-router";
import { useEffect } from "react";

import { useCurrentUser } from "./use-current-user";

/** Keeps signed-out users out of the home page. */
export function useRequireSession() {
  const router = useRouter();
  const { userId, isPending, isSessionError } = useCurrentUser();

  useEffect(() => {
    if (isPending || userId || isSessionError) return;

    router.replace("/auth/sign-in");
  }, [isPending, userId, isSessionError, router]);
}
