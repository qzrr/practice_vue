<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})
const emit = defineEmits(['updateCart', 'removeCart'])

const incrementQuantity = () => {
  emit('updateCart', { id: props.item.id, quantity: props.item.quantity + 1 })
}
const decrementQuantity = () => {
  if (props.item.quantity > 1)
    emit('updateCart', { id: props.item.id, quantity: props.item.quantity - 1 })
  else emit('removeCart', props.item.id)
}
const removeItemFromCart = () => {
  emit('removeCart', props.item.id)
}
</script>

<template>
  <div class="item">
    <img :src="item.img" :alt="item.title" class="cart-item__img" />
    <div class="cart-item__info">
      <h4 class="cart-item__title">{{ item.title }}</h4>
      <p class="cart-item__price">{{ item.price }} руб</p>
      <div class="cart-item__quantity">
        <button @click="decrementQuantity" class="btn btn-sm btn-outline-secondary">-</button
        ><span>{{ item.quantity }}</span>
        <button @click="incrementQuantity" class="btn btn-sm btn-outline-secondary">+</button>
      </div>
      <p>Всего: {{ item.price * item.quantity }} руб</p>
      <button @click="removeItemFromCart" class="btn btn-sm btn-danger">Удалить</button>
    </div>
  </div>
</template>

<style scoped>
.item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.cart-item__info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.cart-item__quantity {
  display: flex;
  gap: 10px;
  align-items: center;
}
</style>
