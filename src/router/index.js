import { createRouter, createWebHistory } from 'vue-router'
import ProductCatalog from '@/views/product-catalog.vue'
import Basket from '@/views/basket.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'productCatalog',
      component: ProductCatalog,
    },
    {
      path: '/basket',
      name: 'basket',
      component: Basket,
    }
  ],
})

export default router
