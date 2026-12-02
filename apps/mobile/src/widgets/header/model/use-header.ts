import { useRouter } from "expo-router";
import { Alert } from "react-native";

import { todoStore } from "@/entities/todo";
import { useCurrentUser } from "@/entities/user";
import { authClient } from "@/lib";

export const useHeader = () => {
  const router = useRouter();
  const { name, initials } = useCurrentUser();

  const handleSignOut = () => {
    Alert.alert("Account", name, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign out",
        style: "destructive",
        onPress: () => {
          void authClient.signOut().finally(() => {
            todoStore.reset();
            router.replace("/auth/sign-in");
          });
        },
      },
    ]);
  };

  return { name, initials, handleSignOut };
};
