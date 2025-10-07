<script setup>
import { useCartStore } from '@/stores/cartStore.js'
const cartStore = useCartStore();
</script>

<template>
  <div class="basket-sidebar">
    <div class="basket-info">
      <div class="basket-content">
        <h3>Ваша корзина</h3>
        <div class="price-container">
          <h5>Товары ({{ cartStore.totalItems }})</h5>
          <p>{{ cartStore.totalPrice }}</p>
        </div>
        <div class="price-container">
          <h5>Сумма:</h5>
          <p>{{ cartStore.totalPrice }}</p>
        </div>
      </div>
      <hr style="height: 1px" />
      <div class="basket-header">
        <button type="button" class="btn btn-success btn-lg">Перейти к оформлению</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.basket-sidebar {
  background: #f1f1f1;
  border-radius: 15px;
  margin-top: 10px;
  height: fit-content;
  align-content: center;
}
.basket-header {
  margin-top: 1rem;
  margin-bottom: 1rem;
}
.basket-info {
  display: flex;
  flex-direction: column;
  margin: 1rem;
}
.basket-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem;
  justify-content: center;
  align-items: center;
}
.price-container {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 1rem;
  margin-left: 30px;
}
</style>
