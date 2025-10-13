<script setup>
defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: [String, null],
    default: null,
  },
  emptyMessage: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div v-if="isLoading" class="state-message">
    <slot name="loading"> "Загрузка товаров..."</slot>
  </div>
  <div v-else-if="error" class="state-message error-message">
    <slot name="error">Произошла ошибка: {{ error }}</slot>
  </div>
  <div v-else-if="emptyMessage" class="empty-message">
    <slot name="empty">нет данных для отображения</slot>
  </div>
  <slot v-else />
</template>

<style scoped>
.state-message {
  width: 100%;
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
}
.error-message {
  color: red;
  border: 1px solid red;
  border-radius: 8px;
  background-color: #fff5f5;
}
</style>
