<script setup>
import BasketSidebar from '@/components/layout/components/basket/basket-sidebar.vue'
import cartArea from '@/components/layout/components/basket/basket-area.vue'
import { useCartStore } from '@/stores/cartStore.js'
const cartStore = useCartStore()
</script>

<template>
  <div class="basket-content">
    <h2>Корзина</h2>
    <div v-if="cartStore.products.length === 0" class="empty-cart-message">Ваша корзина пуста.</div>
    <div v-else class="cart-main">
      <cartArea class="cart-area" />
      <basketSidebar />
    </div>
  </div>
</template>

<style scoped>
.basket-content {
  margin: 100px 60px;
  gap: 20px;
}

.empty-cart-message {
  text-align: center;
  color: #666;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  font-size: 1.2em;
}
.cart-main {
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  gap: 20px;
}

</style>
