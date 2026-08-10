import { createRouter, createWebHistory } from 'vue-router'

import { getProtectedRouteRedirect, normalizeRedirectPath } from '@/router/auth'
import { useAuthStore } from '@/stores/auth'
import AuthCallbackView from '@/views/AuthCallbackView.vue'
import LoginView from '@/views/LoginView.vue'
import ModelView from '@/views/ModelView.vue'
import ProgramView from '@/views/ProgramView.vue'
import PlannerView from '@/views/PlannerView.vue'
import WorkoutsView from '@/views/WorkoutsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'planner',
      component: PlannerView,
    },
    {
      path: '/model',
      name: 'model',
      component: ModelView,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/auth/callback',
      name: 'auth-callback',
      component: AuthCallbackView,
    },
    {
      path: '/workouts',
      name: 'workouts',
      component: WorkoutsView,
      meta: { requiresAuth: true },
    },
    {
      path: '/program',
      name: 'program',
      component: ProgramView,
      meta: { requiresAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  await auth.initialize()

  if (to.name === 'login' && auth.isAuthenticated) {
    return normalizeRedirectPath(to.query.redirect)
  }

  return getProtectedRouteRedirect({
    authenticated: auth.isAuthenticated,
    configured: auth.configured,
    fullPath: to.fullPath,
    requiresAuth: Boolean(to.meta.requiresAuth),
  })
})

export default router
