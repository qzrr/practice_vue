<script setup>
import { useCartStore } from '@/stores/cartStore.js'
const cartStore = useCartStore()
</script>

<template>
  <div class="cart-container">
    <div class="cart-items">
      <div
        class="cart-item"
        v-for="item in cartStore.products"
        :key="item.id"
      >
        <div class="item">
          <img :src="item.img" :alt="item.title" class="cart-item__img" />
          <div class="cart-item__info">
            <h4 class="cart-item__title">{{ item.title }}</h4>
            <p class="cart-item__price">{{ item.price }} руб</p>
            <div class="cart-item__quantity">
              <button
                @click="cartStore.updateProductQuantity(item.id, item.quantity - 1)"
                class="btn btn-sm btn-outline-secondary"
              >
                -
              </button>
              <span>{{ item.quantity }}</span>
              <button
                @click="cartStore.updateProductQuantity(item.id, item.quantity + 1)"
                class="btn btn-sm btn-outline-secondary"
              >
                +
              </button>
            </div>
            <p>Всего: {{ item.price * item.quantity }} руб</p>
            <button @click="cartStore.removeProductFromCart(item.id)" class="btn btn-sm btn-danger">
              Удалить
            </button>
          </div>
        </div>
      </div>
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
.item{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.cart-item__info{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.cart-item__quantity{
  display: flex;
  gap: 10px;
  align-items: center;
}
</style>
