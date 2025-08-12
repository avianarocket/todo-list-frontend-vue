import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import TarefasList from '../views/TarefasList.vue'
import TarefaCreate from '../views/TarefaCreate.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', component: TarefasList },
  { path: '/criar', component: TarefaCreate }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
