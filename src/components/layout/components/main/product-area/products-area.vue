<script setup>
import { useCartStore } from '@/stores/cartStore.js'
import { useProductCatalogStore } from '@/stores/produtsCatalog.js'
import ProductCart from '@/components/layout/components/main/product-area/productCart.vue'
import StateWrapper from '@/components/layout/components/main/StateWrapper.vue'
const cartStore = useCartStore()
const productStore = useProductCatalogStore()
</script>

<template>
  <StateWrapper
    :isLoading="productStore.isLoading"
    :error="productStore.error"
    :emptyMessage="productStore.filteredAndSearchProducts.length === 0 && !productStore"
  >
    <div class="products-area">
      <ProductCart
        v-for="product in productStore.filteredAndSearchProducts"
        :key="product.id"
        :product="product"
        :isInCart="cartStore.isProductInCart(product.id)"
        @addToCart="cartStore.addProductToCart"
        @removeFromCart="cartStore.removeProductFromCart"
      />
    </div>
    <template #empty>
      <div class="empty-message">Нет товаров, соответствующих выбранным фильтрам или поиску.</div>
    </template>
  </StateWrapper>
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
</style>
