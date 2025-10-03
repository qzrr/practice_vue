<script setup>
import { ref } from 'vue'
import FiltersSidebar from '@/components/layout/components/main/filters-sidebar/filters-sidebar.vue'
import CitySearch from '@/components/layout/components/main/Search/citySearch.vue'
import ProductsArea from '@/components/layout/components/main/product-area/products-area.vue'

const selectedCountry = ref('all')
const searchCity = ref('')
</script>

<template>
  <div class="catalog">
    <div class="row">
      <FiltersSidebar v-model:country="selectedCountry" />
      <div class="col-xl-9 col-lg-8 col-md-7 p-3">
        <CitySearch v-model="searchCity"/>
        <ProductsArea :country="selectedCountry" :search-city="searchCity" />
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
