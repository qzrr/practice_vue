<script setup>
import { useProductCatalogStore } from '@/stores/produtsCatalog.js'
import country from '@/api/country.json'
const productStore = useProductCatalogStore()

const countries = country;

</script>

<template>
  <div class="col-xl-3 col-lg-4 col-md-5">
    <div class="p-3">
      <div class="filter-sidebar-header">Страны</div>
      <div class="filter-sidebar-content" v-for="country in countries" :key="country.value">
        <label>
          <input
            type="radio"
            name="country"
            :value="country.value"
            v-model="productStore.selectedCountry"
            @change="productStore.setSelectedCountry(country.value)"
          />
          {{ country.name }} ({{ country.count }})
        </label>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filter-sidebar-header {
  background: var(--primary);
  min-height: 40px;
  display: flex;
  align-items: center;
  color: var(--white);
  border-radius: 10px;
  font-size: 15px;
  padding: 0 5px;
}
.filter-sidebar-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 5px;
}
</style>
