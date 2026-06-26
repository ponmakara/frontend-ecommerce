import { defineStore } from 'pinia'
import axios from 'axios'

const API_URL = 'http://localhost:8000/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
  }),
  
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  
  actions: {
    async register(userData) {
      try {
        const response = await axios.post(`${API_URL}/register`, userData)
        this.token = response.data.token
        this.user = response.data.user
        localStorage.setItem('token', this.token)
        return response.data
      } catch (error) {
        throw error.response.data
      }
    },
    
    async login(credentials) {
      try {
        const response = await axios.post(`${API_URL}/login`, credentials)
        this.token = response.data.token
        this.user = response.data.user
        localStorage.setItem('token', this.token)
        return response.data
      } catch (error) {
        throw error.response.data
      }
    },
    
    async logout() {
      try {
        await axios.post(`${API_URL}/logout`, {}, {
          headers: { Authorization: `Bearer ${this.token}` }
        })
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        this.token = null
        this.user = null
        localStorage.removeItem('token')
      }
    },
    
    async fetchProfile() {
      try {
        const response = await axios.get(`${API_URL}/profile`, {
          headers: { Authorization: `Bearer ${this.token}` }
        })
        this.user = response.data
        return response.data
      } catch (error) {
        throw error.response.data
      }
    },
    
    async updateProfile(userData) {
      try {
        const response = await axios.put(`${API_URL}/profile`, userData, {
          headers: { Authorization: `Bearer ${this.token}` }
        })
        this.user = response.data
        return response.data
      } catch (error) {
        throw error.response.data
      }
    },
    
    async changePassword(passwordData) {
      try {
        const response = await axios.post(`${API_URL}/change-password`, passwordData, {
          headers: { Authorization: `Bearer ${this.token}` }
        })
        return response.data
      } catch (error) {
        throw error.response.data
      }
    }
  }
})
