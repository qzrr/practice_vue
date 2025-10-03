<script setup>
import { ref, watch } from 'vue'
const countries = [
  { id: 0, name: 'Все', count: 21, value: 'all' },
  { id: 1, name: 'Россия', count: 10, value: 'russia' },
  { id: 2, name: 'Франция', count: 5, value: 'france' },
  { id: 3, name: 'Тайланд', count: 6 , value: 'thailand'},
]
const props = defineProps({
  country: {
    type: [String, Number],
    default: 'all',
  },
})
const emit = defineEmits(['update:country'])

const selectedCountry = ref(props.country)

watch(selectedCountry, (newValue) => {
  emit('update:country', newValue)
})
</script>

<template>
  <div class="col-xl-3 col-lg-4 col-md-5">
    <div class="p-3">
      <div class="filter-sidebar-header">Страны</div>
      <div class="filter-sidebar-content" v-for="country in countries" :key="country.value">
        <label>
          <input type="radio" name="country" :value="country.value" v-model="selectedCountry" />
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
