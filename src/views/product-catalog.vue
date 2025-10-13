<script setup>
import { onMounted } from 'vue'
import { useProductCatalogStore } from '@/stores/produtsCatalog.js'
import ProductsArea from '@/components/layout/components/main/product-area/products-area.vue'
import FiltersSidebar from '@/components/layout/components/main/filters-sidebar/filters-sidebar.vue'
import CitySearch from '@/components/layout/components/main/Search/citySearch.vue'

const productStore = useProductCatalogStore()

onMounted(() => {
  if (productStore.products.length === 0 && !productStore.isLoading) {
    productStore.loadProducts()
  }
})
</script>

<template>
  <div class="catalog">
    <div class="row">
      <FiltersSidebar />
      <div class="col-xl-9 col-lg-8 col-md-7 p-3">
        <CitySearch />
        <ProductsArea />
      </div>
    </div>
  </div>
</template>

<style scoped>
.catalog {
  width: 100%;
  height: 100%;
  padding: 10px;
  margin-top: 70px;
}
</style>
