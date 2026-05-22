import { createRouter, createWebHistory } from 'vue-router'
import LandingPage  from '@/views/LandingPage.vue'
import Login        from '@/views/Login.vue'
import Register     from '@/views/Register.vue'
import Dashboard    from '@/views/Dashboard.vue'

// ─── Helper: soma user wo muri localStorage ───────────────────────
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('lsf_cu') || 'null')
  } catch {
    return null
  }
}

// ─── Routes ───────────────────────────────────────────────────────
const routes = [
  {
    path: '/',
    name: 'Home',
    component: LandingPage,
    meta: { title: 'Local Service Finder Rwanda' }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: 'Sign In — LSF',
      guestOnly: true  // Admin gusa ashobora kwinjira; user ayashyirweho kuri Dashboard
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: {
      title: 'Create Account — LSF',
      guestOnly: true
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: {
      title: 'Admin Dashboard — LSF',
      requiresAuth: true,    // 🔒 Basabwa kwinjira
      requiresAdmin: true    // 🔒 Admin gusa
    }
  },
  // ─── Catch-all: route itazwi isubiza kuri home ─────────────────
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

// ─── Create Router ────────────────────────────────────────────────
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Subira hejuru iyo uhinduye page
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

// ─── Navigation Guard ─────────────────────────────────────────────
router.beforeEach((to, from, next) => {
  // Hindura title ya browser
  document.title = to.meta.title || 'Local Service Finder Rwanda'

  const user = getCurrentUser()

  // 🔒 Route isaba authentication + Admin (requiresAuth & requiresAdmin)
  if (to.meta.requiresAdmin) {
    if (!user) {
      // Ntinjiye — ohereza kuri Login, ubike aho yashakaga kujya
      return next({
        name: 'Login',
        query: { redirect: to.fullPath }
      })
    }

    if (!user.isAdmin) {
      // Yinjiye ariko si Admin — ohereza kuri Home + tangaza
      console.warn('⛔ User nta burenganzira bwo kwinjira muri admin section.')
      return next({ name: 'Home' })
    }
  }

  // 🚪 Route ya Guest gusa (Login / Register)
  // Niba usanzwe winjiye nka Admin, musubize kuri Dashboard
  if (to.meta.guestOnly && user?.isAdmin) {
    return next({ name: 'Dashboard' })
  }

  next()
})

export default router
