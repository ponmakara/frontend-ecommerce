<template>
  <div class="home">
    <!-- Hero Section -->
    <div class="bg-primary text-white py-5 mb-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-6">
            <h1 class="display-4 fw-bold">Welcome to E-Commerce Store</h1>
            <p class="lead">Discover amazing products at great prices</p>
            <router-link to="/products" class="btn btn-light btn-lg">Shop Now</router-link>
          </div>
          <div class="col-md-6">
            <div class="text-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Categories Section -->
    <div class="container mb-5">
      <h2 class="text-center mb-4">Shop by Category</h2>
      <div class="row">
        <div v-for="category in categories" :key="category.id" class="col-md-4 mb-4">
          <div class="card h-100">
            <img v-if="category.image" :src="`http://localhost:8000/${category.image}`" class="card-img-top" :alt="category.name" style="height: 200px; object-fit: cover;">
            <div v-else class="card-img-top bg-secondary d-flex align-items-center justify-content-center" style="height: 200px;">
              <span class="text-white">No Image</span>
            </div>
            <div class="card-body">
              <h5 class="card-title">{{ category.name }}</h5>
              <p class="card-text">{{ category.description }}</p>
              <router-link :to="`/products?category_id=${category.id}`" class="btn btn-primary">View Products</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Featured Products Section -->
    <div class="container mb-5">
      <h2 class="text-center mb-4">Featured Products</h2>
      <div class="row">
        <div v-for="product in featuredProducts" :key="product.id" class="col-md-3 mb-4">
          <div class="card product-card h-100" @click="$router.push(`/products/${product.id}`)">
            <img v-if="product.image" :src="`http://localhost:8000/${product.image}`" class="card-img-top product-image" :alt="product.name">
            <div v-else class="card-img-top bg-secondary d-flex align-items-center justify-content-center product-image">
              <span class="text-white">No Image</span>
            </div>
            <div class="card-body">
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text text-primary fw-bold">${{ product.price }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const API_URL = 'http://localhost:8000/api'

const categories = ref([])
const featuredProducts = ref([])

onMounted(async () => {
  try {
    const [categoriesRes, productsRes] = await Promise.all([
      axios.get(`${API_URL}/categories`),
      axios.get(`${API_URL}/products?limit=8`)
    ])
    categories.value = categoriesRes.data
    featuredProducts.value = productsRes.data.slice(0, 8)
  } catch (error) {
    console.error('Error fetching data:', error)
  }
})
</script>
