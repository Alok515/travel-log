<script setup lang="ts">
import type { User } from "better-auth";

import { useAuth } from "~~/stores/auth";

const authStore = useAuth();
const headers = import.meta.server ? useRequestHeaders(["cookie"]) : undefined;
const { data: session } = await useAsyncData("auth:session", () => $fetch<{ user?: User | null } | null>("/api/auth/session", { headers }));

authStore.setUser(session.value?.user ?? null);
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppNavBar />
    <main class="flex-1 flex flex-col">
      <slot />
    </main>
  </div>
</template>
