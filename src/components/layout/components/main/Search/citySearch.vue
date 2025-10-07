<script setup>
import { useProductCatalogStore} from '@/stores/produtsCatalog.js';
const productStore = useProductCatalogStore();

</script>

<template>
  <div class="col" style="padding: 0">
    <div class="input-group">
      <input
        type="text"
        class="form-control"
        placeholder="Название города"
        v-model="productStore.searchQuery"
        @input="productStore.setSearchQuery($event.target.value)"
      />
    </div>
  </div>
</template>

<style scoped></style>
