import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Chat from '../views/Chat.vue'
import Camera from '../views/Camera.vue'
import Login from '../views/Login.vue'
import SessionLog from '../views/SessionLog.vue'
import Learning from '../views/Learning.vue'

const routes = [
  { path: '/', name: 'Dashboard', component: Dashboard },
  { path: '/chat', name: 'Chat', component: Chat },
  { path: '/camera', name: 'Camera', component: Camera },
  { path: '/login', name: 'Login', component: Login },
  { path: '/sessionlog', name: 'SessionLog', component: SessionLog },
  { path: '/learning', name: 'Learning', component: Learning },
  { path: '/:pathMatch(.*)*', redirect: '/' } // Catch all route
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Route guard for authentication
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated')
  if (to.name !== 'Login' && !isAuthenticated) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router