import { defineStore } from 'pinia'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface UserState {
  currentUser: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    currentUser: null,
    isAuthenticated: false,
    isLoading: false
  }),

  getters: {
    userName: (state) => state.currentUser?.name || 'Guest',
    userEmail: (state) => state.currentUser?.email || '',
    userAvatar: (state) => state.currentUser?.avatar || '/default-avatar.png'
  },

  actions: {
    async login(email: string, password: string) {
      this.isLoading = true
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock user data
        const user: User = {
          id: '1',
          name: 'John Doe',
          email: email,
          avatar: '/avatar.jpg'
        }
        
        this.currentUser = user
        this.isAuthenticated = true
        
        // In a real app, you might want to store token in localStorage
        if (process.client) {
          localStorage.setItem('user', JSON.stringify(user))
        }
        
        return { success: true, user }
      } catch (error) {
        console.error('Login failed:', error)
        return { success: false, error: 'Login failed' }
      } finally {
        this.isLoading = false
      }
    },

    async logout() {
      this.currentUser = null
      this.isAuthenticated = false
      
      if (process.client) {
        localStorage.removeItem('user')
      }
    },

    async loadUserFromStorage() {
      if (process.client) {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
          try {
            const user = JSON.parse(storedUser)
            this.currentUser = user
            this.isAuthenticated = true
          } catch (error) {
            console.error('Failed to load user from storage:', error)
            localStorage.removeItem('user')
          }
        }
      }
    },

    updateProfile(updates: Partial<User>) {
      if (this.currentUser) {
        this.currentUser = { ...this.currentUser, ...updates }
        
        if (process.client) {
          localStorage.setItem('user', JSON.stringify(this.currentUser))
        }
      }
    }
  }
})
