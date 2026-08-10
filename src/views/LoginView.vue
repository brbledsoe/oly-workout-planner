<script setup lang="ts">
import Button from 'primevue/button'
import Card from 'primevue/card'
import Message from 'primevue/message'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { normalizeRedirectPath } from '@/router/auth'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const email = ref('')
const password = ref('')
const redirectPath = computed(() => normalizeRedirectPath(route.query.redirect))

async function signInWithPassword() {
  const signedIn = await auth.signInWithPassword(email.value, password.value)
  if (signedIn) {
    await router.replace(redirectPath.value)
  }
}

async function signInWithGoogle() {
  await auth.signInWithGoogle(redirectPath.value)
}
</script>

<template>
  <section class="mx-auto max-w-lg space-y-5">
    <div>
      <h1 class="mb-2 text-4xl font-black tracking-tight">Sign in</h1>
      <p class="m-0 leading-7 text-muted">
        Your Supabase session persists securely in this browser and protects application routes.
      </p>
    </div>

    <Message v-if="!auth.configured" severity="warn" :closable="false">
      Supabase is not configured. Add the two VITE_SUPABASE variables to your local environment
      or Railway service before signing in.
    </Message>
    <Message v-if="auth.errorMessage" severity="error" :closable="false">
      {{ auth.errorMessage }}
    </Message>

    <Card class="border border-line shadow-none">
      <template #content>
        <form class="grid gap-4" @submit.prevent="signInWithPassword">
          <label class="grid gap-2 text-sm font-bold" for="email">
            Email
            <input
              id="email"
              v-model="email"
              class="rounded-lg border border-line bg-white px-3 py-2 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              type="email"
              autocomplete="email"
              required
              :disabled="!auth.configured || auth.loading"
            />
          </label>
          <label class="grid gap-2 text-sm font-bold" for="password">
            Password
            <input
              id="password"
              v-model="password"
              class="rounded-lg border border-line bg-white px-3 py-2 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              type="password"
              autocomplete="current-password"
              required
              :disabled="!auth.configured || auth.loading"
            />
          </label>
          <Button
            label="Sign in with email"
            type="submit"
            :loading="auth.loading"
            :disabled="!auth.configured"
          />
        </form>

        <div class="my-5 flex items-center gap-3 text-xs uppercase tracking-wider text-muted">
          <span class="h-px flex-1 bg-line" />
          or
          <span class="h-px flex-1 bg-line" />
        </div>

        <Button
          class="w-full"
          label="Continue with Google"
          severity="secondary"
          outlined
          :loading="auth.loading"
          :disabled="!auth.configured"
          @click="signInWithGoogle"
        />
      </template>
    </Card>
  </section>
</template>
