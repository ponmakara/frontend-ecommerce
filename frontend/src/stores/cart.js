import { defineStore } from 'pinia'
import axios from 'axios'
import { useAuthStore } from './auth'

const API_URL = 'http://localhost:8000/api'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    loading: false,
  }),
  
  getters: {
    totalItems: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: (state) => state.items.reduce((sum, item) => sum + (item.quantity * item.product.price), 0),
  },
  
  actions: {
    async fetchCart() {
      const authStore = useAuthStore()
      if (!authStore.token) return
      
      this.loading = true
      try {
        const response = await axios.get(`${API_URL}/cart`, {
          headers: { Authorization: `Bearer ${authStore.token}` }
        })
        this.items = response.data
      } catch (error) {
        console.error('Fetch cart error:', error)
      } finally {
        this.loading = false
      }
    },
    
    async addToCart(productId, quantity = 1) {
      const authStore = useAuthStore()
      if (!authStore.token) {
        throw new Error('Please login to add items to cart')
      }
      
      try {
        const response = await axios.post(`${API_URL}/cart`, {
          product_id: productId,
          quantity
        }, {
          headers: { Authorization: `Bearer ${authStore.token}` }
        })
        await this.fetchCart()
        return response.data
      } catch (error) {
        throw error.response.data
      }
    },
    
    async updateCartItem(itemId, quantity) {
      const authStore = useAuthStore()
      try {
        const response = await axios.put(`${API_URL}/cart/${itemId}`, {
          quantity
        }, {
          headers: { Authorization: `Bearer ${authStore.token}` }
        })
        await this.fetchCart()
        return response.data
      } catch (error) {
        throw error.response.data
      }
    },
    
    async removeFromCart(itemId) {
      const authStore = useAuthStore()
      try {
        await axios.delete(`${API_URL}/cart/${itemId}`, {
          headers: { Authorization: `Bearer ${authStore.token}` }
        })
        await this.fetchCart()
      } catch (error) {
        throw error.response.data
      }
    },
    
    async clearCart() {
      const authStore = useAuthStore()
      try {
        await axios.delete(`${API_URL}/cart`, {
          headers: { Authorization: `Bearer ${authStore.token}` }
        })
        this.items = []
      } catch (error) {
        throw error.response.data
      }
    }
  }
})
