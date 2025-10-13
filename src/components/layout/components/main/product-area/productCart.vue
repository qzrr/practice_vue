<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  isInCart: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['addToCart', 'removeFromCart'])
const onAddToCart = () => {
  emit('addToCart', props.product)
}
const onRemoveFromCart = () => {
  emit('removeFromCart', props.product.id)
}
</script>

<template>
  <div class="card text-center card-product">
    <div class="products-area__img">
      <img class="card-img" :src="product.img" alt="@/assets/logo.svg" />
    </div>
    <div class="card-body">
      <p>{{ product.country }}</p>
      <h4 class="card-product__title">{{ product.title }}</h4>
      <p class="card-product__price">{{ product.price }} руб</p>
      <p>
        <button v-if="!isInCart" @click="onAddToCart" type="button" class="btn btn-primary">
          Заказать
        </button>
        <button v-else @click="onRemoveFromCart" type="button" class="btn btn-danger">
          Отмена
        </button>
      </p>
    </div>
  </div>
</template>

<style scoped>
.card-product {
  min-width: 200px;
}
</style>
