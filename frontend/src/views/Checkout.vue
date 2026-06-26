<template>
  <div class="checkout container py-5">
    <h1 class="mb-4">Checkout</h1>
    
    <div v-if="cartStore.items.length === 0" class="alert alert-info">
      Your cart is empty. <router-link to="/products">Continue shopping</router-link>
    </div>
    
    <div v-else>
      <div class="row">
        <div class="col-md-8">
          <div class="card">
            <div class="card-body">
              <h5>Shipping Information</h5>
              <form @submit.prevent="placeOrder">
                <div class="mb-3">
                  <label class="form-label">Shipping Address</label>
                  <textarea v-model="form.shipping_address" class="form-control" rows="3" required></textarea>
                </div>
                
                <div class="mb-3">
                  <label class="form-label">Phone</label>
                  <input v-model="form.phone" type="tel" class="form-control" required>
                </div>
                
                <div class="mb-3">
                  <label class="form-label">Notes (Optional)</label>
                  <textarea v-model="form.notes" class="form-control" rows="2"></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary btn-lg" :disabled="loading">
                  <span v-if="loading" class="spinner-border spinner-border-sm"></span>
                  {{ loading ? 'Processing...' : 'Place Order' }}
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <div class="col-md-4">
          <div class="card">
            <div class="card-body">
              <h5>Order Summary</h5>
              <hr>
              <div v-for="item in cartStore.items" :key="item.id" class="d-flex justify-content-between mb-2">
                <span>{{ item.product.name }} x {{ item.quantity }}</span>
                <span>${{ (item.quantity * item.product.price).toFixed(2) }}</span>
              </div>
              <hr>
              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <hr>
              <div class="d-flex justify-content-between">
                <strong>Total</strong>
                <strong>${{ cartStore.totalPrice.toFixed(2) }}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'

const API_URL = 'http://localhost:8000/api'
const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const form = ref({
  shipping_address: '',
  phone: '',
  notes: ''
})

const loading = ref(false)

const placeOrder = async () => {
  loading.value = true
  try {
    const response = await axios.post(`${API_URL}/orders`, form.value, {
      headers: { Authorization: `Bearer ${authStore.token}` }
    })
    alert('Order placed successfully!')
    await cartStore.fetchCart()
    router.push(`/orders`)
  } catch (error) {
    alert('Error placing order')
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await cartStore.fetchCart()
  
  // Pre-fill user info if available
  const user = await authStore.fetchProfile()
  if (user) {
    form.value.shipping_address = user.address || ''
    form.value.phone = user.phone || ''
  }
})
</script>
