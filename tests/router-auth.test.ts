import { describe, expect, it } from 'vitest'

import { getProtectedRouteRedirect, normalizeRedirectPath } from '@/router/auth'

describe('authentication routing', () => {
  it('preserves a safe nested route for post-login navigation', () => {
    expect(normalizeRedirectPath('/program?week=2')).toBe('/program?week=2')
    expect(normalizeRedirectPath('https://example.com')).toBe('/workouts')
    expect(normalizeRedirectPath('//example.com')).toBe('/workouts')
  })

  it('redirects unauthenticated users while preserving their intended route', () => {
    expect(
      getProtectedRouteRedirect({
        authenticated: false,
        configured: true,
        fullPath: '/workouts?week=2',
        requiresAuth: true,
      }),
    ).toEqual({
      name: 'login',
      query: { redirect: '/workouts?week=2' },
    })
  })

  it('identifies missing Supabase configuration without weakening route protection', () => {
    expect(
      getProtectedRouteRedirect({
        authenticated: false,
        configured: false,
        fullPath: '/program',
        requiresAuth: true,
      }),
    ).toEqual({
      name: 'login',
      query: { reason: 'configuration', redirect: '/program' },
    })
  })

  it('allows authenticated users and public routes', () => {
    expect(
      getProtectedRouteRedirect({
        authenticated: true,
        configured: true,
        fullPath: '/workouts',
        requiresAuth: true,
      }),
    ).toBeUndefined()
    expect(
      getProtectedRouteRedirect({
        authenticated: false,
        configured: true,
        fullPath: '/model',
        requiresAuth: false,
      }),
    ).toBeUndefined()
  })
})
