import { createRouter, createWebHistory } from 'vue-router'
import ProductCatalog from '@/views/product-catalog.vue'
import CartCompComp from '@/views/cartComp.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'productCatalog',
      component: ProductCatalog,
    },
    {
      path: '/cartComp',
      name: 'cartComp',
      component: CartCompComp,
    }
  ],
})

export default router
