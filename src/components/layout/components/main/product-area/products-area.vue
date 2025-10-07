<script setup>
import { useCartStore } from '@/stores/cartStore.js'
import { useProductCatalogStore } from '@/stores/produtsCatalog.js'

const cartStore = useCartStore()
const productStore = useProductCatalogStore()
</script>

<template>
  <div class="products-area">
    <p v-if="productStore.isLoading">"Загрузка товаров"</p>
    <p v-else-if="productStore.error">{{ productStore.error }}</p>
    <div
      v-else-if="productStore.filteredAndSearchProducts.length === 0"
      class="no-products-message"
    >
      Нет товаров, соответствующих выбранным фильтрам или поиску.
    </div>
    <div
      v-else
      class="card text-center card-product"
      v-for="product in productStore.filteredAndSearchProducts"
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
          <button
            v-if="!cartStore.isProductInCart(product.id)"
            @click="cartStore.addProductToCart(product)"
            type="button"
            class="btn btn-primary"
          >
            Заказать
          </button>
          <button
            v-else
            @click="cartStore.removeProductFromCart(product.id)"
            type="button"
            class="btn btn-danger"
          >
            Отмена
          </button>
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
