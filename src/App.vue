<script setup>
import { RouterView } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
</script>

<template class="app">
  <MainLayout>
    <RouterView />
  </MainLayout>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
</style>
