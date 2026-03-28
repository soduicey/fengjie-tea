import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('../views/Layout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue')
      },
      // 生产管理
      {
        path: 'purchase',
        name: 'Purchase',
        component: () => import('../views/Purchase.vue')
      },
      {
        path: 'processing',
        name: 'Processing',
        component: () => import('../views/Processing.vue')
      },
      {
        path: 'quality',
        name: 'Quality',
        component: () => import('../views/Quality.vue')
      },
      {
        path: 'warehouse',
        name: 'Warehouse',
        component: () => import('../views/Warehouse.vue')
      },
      // 销售管理
      {
        path: 'customer',
        name: 'Customer',
        component: () => import('../views/Customer.vue')
      },
      {
        path: 'order',
        name: 'Order',
        component: () => import('../views/Order.vue')
      },
      {
        path: 'inventory',
        name: 'Inventory',
        component: () => import('../views/Inventory.vue')
      },
      // 追溯管理
      {
        path: 'trace',
        name: 'Trace',
        component: () => import('../views/Trace.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isLoggedIn()) {
    next('/login')
  } else if (to.path === '/login' && authStore.isLoggedIn()) {
    next('/')
  } else {
    next()
  }
})

export default router
