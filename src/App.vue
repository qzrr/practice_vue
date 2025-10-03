<script setup>
import { RouterView } from 'vue-router'
import Layout from '@/components/layout/layout.vue'
</script>

<template class="app">
  <Layout>
    <RouterView />
  </Layout>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
</style>
