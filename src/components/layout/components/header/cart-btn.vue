<script setup>
import {useCartStore} from '@/stores/cartStore.js';
const cartStore = useCartStore();
</script>

<template>
  <div class="cursor-pointer">
    <a @click="$router.push('/cartComp')" class="btn btn-primary">
      Корзина <span class="badge badge-light">{{ cartStore.totalItems }}</span>
    </a>
  </div>
</template>

<style scoped></style>
