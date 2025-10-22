import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import LandingPage from '../views/LandingPage.vue'
import CheeseFacts from '../views/CheeseFacts.vue'
import FactDetail from '../views/FactDetail.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: LandingPage
  },
  {
    path: '/facts',
    name: 'cheese-facts',
    component: CheeseFacts
  },
  {
    path: '/facts/:id',
    name: 'fact-detail',
    component: FactDetail
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
