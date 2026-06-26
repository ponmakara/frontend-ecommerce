import { defineStore } from 'pinia'
import axios from 'axios'
import { useAuthStore } from './auth'

const API_URL = 'http://localhost:8000/api'

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({
    items: [],
    loading: false,
  }),
  
  actions: {
    async fetchWishlist() {
      const authStore = useAuthStore()
      if (!authStore.token) return
      
      this.loading = true
      try {
        const response = await axios.get(`${API_URL}/wishlist`, {
          headers: { Authorization: `Bearer ${authStore.token}` }
        })
        this.items = response.data
      } catch (error) {
        console.error('Fetch wishlist error:', error)
      } finally {
        this.loading = false
      }
    },
    
    async addToWishlist(productId) {
      const authStore = useAuthStore()
      if (!authStore.token) {
        throw new Error('Please login to add items to wishlist')
      }
      
      try {
        const response = await axios.post(`${API_URL}/wishlist`, {
          product_id: productId
        }, {
          headers: { Authorization: `Bearer ${authStore.token}` }
        })
        await this.fetchWishlist()
        return response.data
      } catch (error) {
        throw error.response.data
      }
    },
    
    async removeFromWishlist(productId) {
      const authStore = useAuthStore()
      try {
        await axios.delete(`${API_URL}/wishlist/${productId}`, {
          headers: { Authorization: `Bearer ${authStore.token}` }
        })
        await this.fetchWishlist()
      } catch (error) {
        throw error.response.data
      }
    },
    
    isInWishlist(productId) {
      return this.items.some(item => item.product_id === productId)
    }
  }
})
