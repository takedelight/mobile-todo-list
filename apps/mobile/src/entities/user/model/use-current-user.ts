import { authClient } from "@/lib";

/** Session as the UI needs it: name, initials, id. */
export function useCurrentUser() {
  const { data, isPending, error } = authClient.useSession();

  const fullName = data?.user?.name?.trim() || "there";
  const name = fullName.split(" ")[0] || fullName;

  return {
    userId: data?.user?.id,
    name,
    initials: name.slice(0, 1).toUpperCase(),
    isPending,
    isSessionError: Boolean(error),
  };
}
