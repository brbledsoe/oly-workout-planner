export interface ProtectedRouteState {
  configured: boolean
  authenticated: boolean
  requiresAuth: boolean
  fullPath: string
}

export function normalizeRedirectPath(value: unknown, fallback = '/workouts') {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')
    ? value
    : fallback
}

export function getProtectedRouteRedirect(state: ProtectedRouteState) {
  if (!state.requiresAuth || state.authenticated) return undefined

  return {
    name: 'login' as const,
    query: {
      redirect: state.fullPath,
      ...(state.configured ? {} : { reason: 'configuration' }),
    },
  }
}
