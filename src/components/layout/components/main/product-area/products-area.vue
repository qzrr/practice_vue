<script setup>
import { computed } from 'vue'

const props = defineProps({
  country: {
    type: [String, Number],
    default: 'all',
  },
  searchCity: {
    type: String,
    default: '',
  },
})
const products = [
  {
    id: 1,
    country: 'russia',
    title: 'Сочи',
    price: 200000,
    img: 'https://placeimg.dev/255/255/nature',
  },
  {
    id: 2,
    country: 'france',
    title: 'Париж',
    price: 300000,
    img: 'https://placeimg.dev/255/255/nature',
  },
  {
    id: 3,
    country: 'thailand',
    title: 'Бангкок',
    price: 250000,
    img: 'https://placeimg.dev/255/255/nature',
  },
  {
    id: 4,
    country: 'russia',
    title: 'Москва',
    price: 150000,
    img: 'https://placeimg.dev/255/255/nature',
  },
  {
    id: 5,
    country: 'france',
    title: 'Лион',
    price: 280000,
    img: 'https://placeimg.dev/255/255/nature',
  },
  {
    id: 6,
    country: 'thailand',
    title: 'Пхукет',
    price: 220000,
    img: 'https://placeimg.dev/255/255/nature',
  },
]
const filteredProducts = computed(() => {
  let currentProducts = products

  const countryToFilter = String(props.country)
  if (countryToFilter !== 'all') {
    currentProducts = currentProducts.filter((product) => product.country === countryToFilter)
  }

  if (props.searchCity) {
    const query = props.searchCity.toLowerCase()
    currentProducts = currentProducts.filter((product) =>
      product.title.toLowerCase().includes(query),
    )
  }

  return currentProducts
})
</script>

<template>
  <div class="products-area">
    <div
      class="card text-center card-product"
      v-for="product in filteredProducts"
      :key="product.id"
    >
      <div class="products-area__img">
        <img class="card-img" :src="product.img" alt="@/assets/logo.svg" />
      </div>
      <div class="card-body">
        <p>{{ product.country }}</p>
        <h4 class="card-product__title">{{ product.title }}</h4>
        <p class="card-product__price">{{ product.price }} руб</p>
        <p>
          <button type="button" class="btn btn-primary">Заказать</button>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.products-area {
  display: flex;
  gap: 10px;
  flex-direction: row;
  justify-content: flex-start;
  flex-wrap: wrap;
  padding-top: 10px;
}

.card-product {
  min-width: 200px;
}
</style>
