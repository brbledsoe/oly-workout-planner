<script setup lang="ts">
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const accountLabel = computed(() => auth.user?.email ?? 'Signed in')

async function signOut() {
  await auth.signOut()
  if (!auth.isAuthenticated) {
    await router.push('/login')
  }
}
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink">
    <header class="border-b border-line bg-white">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <RouterLink class="flex min-w-0 items-center gap-3 no-underline" to="/">
          <span
            class="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-sm font-black text-white"
            aria-hidden="true"
          >
            OLY
          </span>
          <span class="min-w-0">
            <strong class="block truncate text-base">Oly Workout Planner</strong>
            <span class="block truncate text-xs text-muted">Scientific planning foundation</span>
          </span>
        </RouterLink>

        <nav class="flex items-center gap-2" aria-label="Main navigation">
          <Button as-child label="Planner" severity="secondary" text size="small">
            <RouterLink to="/">Planner</RouterLink>
          </Button>
          <Button as-child label="Workouts" severity="secondary" text size="small">
            <RouterLink to="/workouts">Workouts</RouterLink>
          </Button>
          <Button as-child label="Program" severity="secondary" text size="small">
            <RouterLink to="/program">Program</RouterLink>
          </Button>
          <Button as-child label="Model" severity="secondary" text size="small">
            <RouterLink to="/model">Model</RouterLink>
          </Button>
          <template v-if="auth.isAuthenticated">
            <Tag severity="success" :value="accountLabel" />
            <Button label="Sign out" severity="secondary" outlined size="small" @click="signOut" />
          </template>
          <Button v-else as-child label="Sign in" size="small">
            <RouterLink to="/login">Sign in</RouterLink>
          </Button>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-7xl px-5 py-8 lg:px-8">
      <slot />
    </main>
  </div>
</template>
