import { createRouter, createWebHistory } from 'vue-router'
import { session } from '@/auth/session'
import { pendingSignup } from '@/auth/pendingSignup'

declare module 'vue-router' {
  interface RouteMeta {
    /** Only for logged-out visitors (login, register...). */
    guestOnly?: boolean
    /** Needs a login but not a verified email (the verify page). */
    allowUnverified?: boolean
  }
}

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue'), meta: { guestOnly: true } },
    { path: '/register', name: 'register', component: () => import('@/views/RegisterView.vue'), meta: { guestOnly: true } },
    {
      path: '/forgot-password',
      name: 'forgotPassword',
      component: () => import('@/views/ForgotPasswordView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/social-signup',
      name: 'socialSignup',
      component: () => import('@/views/SocialSignupView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/verify-email',
      name: 'verifyEmail',
      component: () => import('@/views/VerifyEmailView.vue'),
      meta: { allowUnverified: true },
    },
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.beforeEach((to) => {
  const loggedIn = session.isAuthenticated.value
  if (to.meta.guestOnly) {
    if (loggedIn) return session.isVerified.value ? '/' : '/verify-email'
    // The sign-up completion page makes no sense without a pending social sign-in.
    if (to.name === 'socialSignup' && !pendingSignup.signupToken) return '/login'
    return true
  }
  if (!loggedIn) return '/login'
  if (!session.isVerified.value && !to.meta.allowUnverified) return '/verify-email'
  if (session.isVerified.value && to.name === 'verifyEmail') return '/'
  return true
})
