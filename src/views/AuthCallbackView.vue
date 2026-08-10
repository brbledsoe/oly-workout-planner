<script setup lang="ts">
import Button from 'primevue/button'
import Card from 'primevue/card'
import ProgressSpinner from 'primevue/progressspinner'
import { watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

import { normalizeRedirectPath } from '@/router/auth'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

watch(
  () => auth.isAuthenticated,
  async (isAuthenticated) => {
    if (isAuthenticated) {
      await router.replace(normalizeRedirectPath(route.query.redirect))
    }
  },
  { immediate: true },
)
</script>

<template>
  <section class="mx-auto max-w-lg">
    <Card class="border border-line text-center shadow-none">
      <template #title>Completing sign in</template>
      <template #content>
        <ProgressSpinner v-if="auth.configured && !auth.errorMessage" class="size-10" />
        <p class="leading-7 text-muted">
          {{
            auth.errorMessage ??
            (auth.configured
              ? 'Waiting for Supabase to confirm your session.'
              : 'Supabase is not configured in this environment.')
          }}
        </p>
        <Button v-if="auth.errorMessage || !auth.configured" as-child label="Return to sign in">
          <RouterLink to="/login">Return to sign in</RouterLink>
        </Button>
      </template>
    </Card>
  </section>
</template>
