import { createRouter, createWebHistory } from 'vue-router'
import CatalogPage from '@/pages/CatalogPage.vue'
import ProductPage from '@/pages/ProductPage.vue'
import CartPage from '@/pages/CartPage.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: CatalogPage },
    { path: '/category/:categoryId', name: 'category', component: CatalogPage, props: true },
    { path: '/product/:productId', name: 'product', component: ProductPage, props: true },
    { path: '/cart', name: 'cart', component: CartPage },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})
