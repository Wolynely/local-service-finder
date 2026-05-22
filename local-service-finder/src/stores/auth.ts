import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as null | {
      id: number
      fn: string
      ln: string
      email: string
      ph?: string
      dist?: string
      isAdmin: boolean
      joined?: string
      color?: string
    }
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    isAdmin: (state) => !!state.user?.isAdmin,
    canAccess: (state) => (permission: string) => {
      if (!state.user) return false
      if (state.user.isAdmin) return true
      return state.hasPermission(permission)
    }
  },

  actions: {
    // Nyuma API, HINDUYA iki mu async function yakorera API
    login(email: string, password: string) {
      const users = JSON.parse(localStorage.getItem('lsf_users') || '[]')
      const found = users.find((u: any) => u.email === email && u.pw === password)

      if (!found) {
        throw new Error('Email cyangwa password ntabwo ari zo.')
      }

      this.user = {
        id: found.id,
        fn: found.fn,
        ln: found.ln,
        email: found.email,
        ph: found.ph,
        dist: found.dist,
        isAdmin: found.isAdmin || false,
        joined: found.joined,
        color: found.color
      }

      localStorage.setItem('lsf_cu', JSON.stringify(this.user))
    },

    logout() {
      this.user = null
      localStorage.removeItem('lsf_cu')
    },

    loadUser() {
      const saved = localStorage.getItem('lsf_cu')
      if (saved) {
        try {
          this.user = JSON.parse(saved)
        } catch {
          localStorage.removeItem('lsf_cu')
        }
      }
    },

    updateUser(updates: Partial<typeof this.user>) {
      if (!this.user) return
      this.user = { ...this.user, ...updates }
      localStorage.setItem('lsf_cu', JSON.stringify(this.user))
    },

    hasPermission(permission: string): boolean {
      if (!this.user || !this.user.isAdmin) return false
      return true // Admin aba ari yo bizoshobora byose
    }
  }
})