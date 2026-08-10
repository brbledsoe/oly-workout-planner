import type { Session } from '@supabase/supabase-js'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { isSupabaseConfigured, supabase } from '@/lib/supabase'

export const useAuthStore = defineStore('auth', () => {
  const session = ref<Session | null>(null)
  const initialized = ref(false)
  const loading = ref(false)
  const errorMessage = ref<string | null>(null)
  let authSubscription: { unsubscribe: () => void } | null = null

  const user = computed(() => session.value?.user ?? null)
  const isAuthenticated = computed(() => user.value !== null)

  async function initialize() {
    if (initialized.value) return

    if (!supabase) {
      initialized.value = true
      return
    }

    const { data, error } = await supabase.auth.getSession()
    if (error) {
      errorMessage.value = error.message
    }
    session.value = data.session

    authSubscription?.unsubscribe()
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      session.value = nextSession
      errorMessage.value = null
    })
    authSubscription = listener.subscription
    initialized.value = true
  }

  async function signInWithPassword(email: string, password: string) {
    if (!supabase) {
      errorMessage.value = 'Supabase is not configured for this environment.'
      return false
    }

    loading.value = true
    errorMessage.value = null
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    loading.value = false

    if (error) {
      errorMessage.value = error.message
      return false
    }

    return true
  }

  async function signInWithGoogle(redirectPath = '/workouts') {
    if (!supabase) {
      errorMessage.value = 'Supabase is not configured for this environment.'
      return
    }

    loading.value = true
    errorMessage.value = null
    const callbackUrl = new URL('/auth/callback', window.location.origin)
    callbackUrl.searchParams.set('redirect', redirectPath)

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: callbackUrl.toString(),
      },
    })

    if (error) {
      errorMessage.value = error.message
      loading.value = false
    }
  }

  async function signOut() {
    if (!supabase) return

    loading.value = true
    errorMessage.value = null
    const { error } = await supabase.auth.signOut()
    loading.value = false

    if (error) {
      errorMessage.value = error.message
    }
  }

  return {
    configured: isSupabaseConfigured,
    errorMessage,
    initialized,
    isAuthenticated,
    loading,
    session,
    user,
    initialize,
    signInWithGoogle,
    signInWithPassword,
    signOut,
  }
})
