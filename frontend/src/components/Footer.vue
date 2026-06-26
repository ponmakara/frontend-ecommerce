<template>
  <footer class="bg-dark text-white mt-5 py-4">
    <div class="container">
      <div class="row">
        <div class="col-md-4">
          <h5>E-Commerce Store</h5>
          <p>Your one-stop shop for all your needs.</p>
        </div>
        <div class="col-md-4">
          <h5>Quick Links</h5>
          <ul class="list-unstyled">
            <li><router-link to="/" class="text-white">Home</router-link></li>
            <li><router-link to="/products" class="text-white">Products</router-link></li>
          </ul>
        </div>
        <div class="col-md-4">
          <h5>Contact</h5>
          <p>Email: info@ecommerce.com</p>
          <p>Phone: +1 234 567 890</p>
        </div>
      </div>
      <hr class="bg-light">
      <p class="text-center mb-0">&copy; 2024 E-Commerce Store. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup>
</script>
