import type { User } from "better-auth";

import { createAuthClient } from "better-auth/vue";

const authClient = createAuthClient();

export const useAuth = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const isLoading = ref(false);

  async function init(headers?: HeadersInit) {
    isLoading.value = true;
    try {
      const data = await $fetch<{ user?: User | null } | null>("/api/auth/session", {
        headers,
      });
      user.value = data?.user ?? null;
    }
    catch {
      user.value = null;
    }
    finally {
      isLoading.value = false;
    }
  }

  // better ssr
  function setUser(value: User | null) {
    user.value = value;
  }

  async function signIn() {
    const { csrf } = useCsrf();
    const headers = new Headers();
    headers.append("csrf-token", csrf);
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
      errorCallbackURL: "/dashboard/error",
      fetchOptions: {
        headers,
      },
    });
  }

  async function signOut() {
    const { csrf } = useCsrf();
    const headers = new Headers();
    headers.append("csrf-token", csrf);
    await authClient.signOut({
      fetchOptions: {
        headers,
      },
    });
    user.value = null;
    navigateTo("/");
  }

  return { signIn, isLoading, user, signOut, init, setUser };
});
