<script setup>
import { useCartStore } from '@/stores/cartStore.js'
import CartCompItem from '@/components/layout/components/cartComp/cartCompItem.vue'

const cartStore = useCartStore()

function handleRemoveItem(ProductId) {
  cartStore.removeProductFromCart(ProductId)
}

function handleUpdateQuantity({ id, quantity }) {
  cartStore.updateProductQuantity(id, quantity)
}
</script>

<template>
  <div class="cart-container">
    <div class="cart-items">
      <CartCompItem
        class="cart-item"
        v-for="item in cartStore.products"
        :key="item.id"
        :item="item"
        @updateCart="handleUpdateQuantity"
        @removeCart="handleRemoveItem"
      />
    </div>
  </div>
</template>

<style scoped>
.cart-container {
  padding: 20px;
  display: flex;
  gap: 10px;
  flex-direction: row;
  justify-content: flex-start;
  flex-wrap: wrap;
}

.cart-items {
  margin-top: 20px;
  padding-top: 15px;
  min-width: 200px;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 20px;
}

.cart-item {
  border: 1px solid #f1f1f1;
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
  border-bottom: 1px solid #ddd;
  padding-bottom: 15px;
}
</style>
