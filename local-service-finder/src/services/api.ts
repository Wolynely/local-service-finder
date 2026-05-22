/**
 * API Service Layer
 * Simulates API communication with localStorage backend
 * Nyuma, HINDURA iki mu API calls ya HTTP (axios, fetch, etc.)
 */

interface Service {
  id: string | number
  name: string
  catN: string
  catI?: string
  dist: string
  status: string
  desc?: string
  rating?: number
  reviews?: number
  phone?: string
  hours?: string
  price?: string
}

interface User {
  id: number
  fn: string
  ln: string
  email: string
  ph?: string
  dist?: string
  isAdmin: boolean
  joined?: string
  color?: string
  pw?: string
}

interface Feedback {
  id: number
  name: string
  email?: string
  stars: number
  msg: string
  tags?: string[]
  emo?: string
  date?: string
}

// ───────────────────────────────────────────────────────────────
// Auth API
// ───────────────────────────────────────────────────────────────
export const authAPI = {
  async login(email: string, password: string): Promise<User> {
    // Simulation: localStorage lookup
    const users: User[] = JSON.parse(localStorage.getItem('lsf_users') || '[]')
    const user = users.find(u => u.email === email && u.pw === password)

    if (!user) {
      throw new Error('Email cyangwa password ntabwo ari zo.')
    }

    if (!user.isAdmin) {
      throw new Error('⛔ Ntabwo uri admin.')
    }

    return user
  },

  async register(data: Omit<User, 'id'>): Promise<User> {
    const users: User[] = JSON.parse(localStorage.getItem('lsf_users') || '[]')

    if (users.find(u => u.email === data.email)) {
      throw new Error('Email isanzwe ikoreshwa.')
    }

    const newUser: User = {
      ...data,
      id: Date.now()
    }

    users.push(newUser)
    localStorage.setItem('lsf_users', JSON.stringify(users))

    return newUser
  },

  async getCurrentUser(): Promise<User | null> {
    const saved = localStorage.getItem('lsf_cu')
    if (!saved) return null

    try {
      return JSON.parse(saved)
    } catch {
      return null
    }
  },

  async updateProfile(userId: number, updates: Partial<User>): Promise<User> {
    const users: User[] = JSON.parse(localStorage.getItem('lsf_users') || '[]')
    const idx = users.findIndex(u => u.id === userId)

    if (idx === -1) {
      throw new Error('User ntabonetse.')
    }

    users[idx] = { ...users[idx], ...updates }
    localStorage.setItem('lsf_users', JSON.stringify(users))

    const current = localStorage.getItem('lsf_cu')
    if (current) {
      const currentUser = JSON.parse(current)
      if (currentUser.id === userId) {
        localStorage.setItem('lsf_cu', JSON.stringify({ ...currentUser, ...updates }))
      }
    }

    return users[idx]
  }
}

// ───────────────────────────────────────────────────────────────
// Services API (CRUD)
// ───────────────────────────────────────────────────────────────
export const servicesAPI = {
  async getAll(limit = 200): Promise<Service[]> {
    const adminSvcs: Service[] = JSON.parse(
      localStorage.getItem('lsf_admin_svcs') || '[]'
    )
    return adminSvcs.slice(0, limit)
  },

  async create(service: Omit<Service, 'id'>): Promise<Service> {
    const adminSvcs: Service[] = JSON.parse(
      localStorage.getItem('lsf_admin_svcs') || '[]'
    )

    const newService: Service = {
      ...service,
      id: Date.now()
    }

    adminSvcs.unshift(newService)
    localStorage.setItem('lsf_admin_svcs', JSON.stringify(adminSvcs))

    return newService
  },

  async update(id: string | number, updates: Partial<Service>): Promise<Service> {
    const adminSvcs: Service[] = JSON.parse(
      localStorage.getItem('lsf_admin_svcs') || '[]'
    )

    const idx = adminSvcs.findIndex(s => s.id === id)
    if (idx === -1) {
      throw new Error('Service ntabonetse.')
    }

    adminSvcs[idx] = { ...adminSvcs[idx], ...updates }
    localStorage.setItem('lsf_admin_svcs', JSON.stringify(adminSvcs))

    return adminSvcs[idx]
  },

  async delete(id: string | number): Promise<void> {
    const adminSvcs: Service[] = JSON.parse(
      localStorage.getItem('lsf_admin_svcs') || '[]'
    )

    const filtered = adminSvcs.filter(s => s.id !== id)
    localStorage.setItem('lsf_admin_svcs', JSON.stringify(filtered))
  },

  async search(query: string, district?: string): Promise<Service[]> {
    const svcs = await this.getAll()
    const q = query.toLowerCase()

    return svcs.filter(s => {
      const matchesQuery =
        s.name.toLowerCase().includes(q) ||
        (s.catN?.toLowerCase().includes(q)) ||
        (s.desc?.toLowerCase().includes(q))

      const matchesDistrict = !district || s.dist === district

      return matchesQuery && matchesDistrict
    })
  }
}

// ───────────────────────────────────────────────────────────────
// Users API (Admin)
// ───────────────────────────────────────────────────────────────
export const usersAPI = {
  async getAll(): Promise<User[]> {
    return JSON.parse(localStorage.getItem('lsf_users') || '[]')
  },

  async getById(id: number): Promise<User> {
    const users = await this.getAll()
    const user = users.find(u => u.id === id)

    if (!user) {
      throw new Error('User ntabonetse.')
    }

    return user
  },

  async toggleAdmin(id: number): Promise<User> {
    const users: User[] = JSON.parse(localStorage.getItem('lsf_users') || '[]')
    const idx = users.findIndex(u => u.id === id)

    if (idx === -1) {
      throw new Error('User ntabonetse.')
    }

    users[idx].isAdmin = !users[idx].isAdmin
    localStorage.setItem('lsf_users', JSON.stringify(users))

    return users[idx]
  },

  async delete(id: number): Promise<void> {
    const users: User[] = JSON.parse(localStorage.getItem('lsf_users') || '[]')
    const filtered = users.filter(u => u.id !== id)
    localStorage.setItem('lsf_users', JSON.stringify(filtered))
  }
}

// ───────────────────────────────────────────────────────────────
// Feedback API
// ───────────────────────────────────────────────────────────────
export const feedbackAPI = {
  async getAll(): Promise<Feedback[]> {
    return JSON.parse(localStorage.getItem('lsf_feedbacks') || '[]')
  },

  async create(feedback: Omit<Feedback, 'id' | 'date'>): Promise<Feedback> {
    const feedbacks: Feedback[] = await this.getAll()

    const newFeedback: Feedback = {
      ...feedback,
      id: Date.now(),
      date: new Date().toISOString()
    }

    feedbacks.push(newFeedback)
    localStorage.setItem('lsf_feedbacks', JSON.stringify(feedbacks))

    return newFeedback
  },

  async delete(id: number): Promise<void> {
    const feedbacks: Feedback[] = await this.getAll()
    const filtered = feedbacks.filter(f => f.id !== id)
    localStorage.setItem('lsf_feedbacks', JSON.stringify(filtered))
  },

  async getStats() {
    const feedbacks = await this.getAll()
    const total = feedbacks.length
    const avgRating = feedbacks.length > 0
      ? (feedbacks.reduce((sum, f) => sum + (f.stars || 0), 0) / feedbacks.length).toFixed(1)
      : 0

    return {
      total,
      avgRating,
      byRating: {
        5: feedbacks.filter(f => f.stars === 5).length,
        4: feedbacks.filter(f => f.stars === 4).length,
        3: feedbacks.filter(f => f.stars === 3).length,
        2: feedbacks.filter(f => f.stars === 2).length,
        1: feedbacks.filter(f => f.stars === 1).length
      }
    }
  }
}

// ───────────────────────────────────────────────────────────────
// Main API client export
// ───────────────────────────────────────────────────────────────
export default {
  auth: authAPI,
  services: servicesAPI,
  users: usersAPI,
  feedback: feedbackAPI
}
