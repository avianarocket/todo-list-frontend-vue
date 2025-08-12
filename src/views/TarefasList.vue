<template>
  <div>
    <h2>Lista de Tarefas</h2>
    <div v-if="loading">Carregando...</div>
    <div v-else>
      <ul>
        <li v-for="t in tarefas" :key="t.id" style="margin:8px 0">
          <strong>{{ t.titulo }}</strong>
          <div>{{ t.descricao }}</div>
          <div style="margin-top:6px">
            <button @click="marcar(t.id)" :disabled="t.status">✔ Concluir</button>
            <button @click="remover(t.id)" style="margin-left:8px">🗑 Remover</button>
          </div>
        </li>
      </ul>
      <div v-if="tarefas.length===0">Nenhuma tarefa ainda</div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import api from '../services/api'

interface Tarefa { id: number; titulo: string; descricao: string; status: boolean }

export default defineComponent({
  setup() {
    const tarefas = ref<Tarefa[]>([])
    const loading = ref(true)

    const listar = async () => {
      loading.value = true
      try {
        const res = await api.get('/tarefas')
        tarefas.value = res.data
      } catch (err) {
        console.error(err)
        alert('Erro ao carregar tarefas')
      } finally {
        loading.value = false
      }
    }

    const marcar = async (id: number) => {
      try {
        await api.patch(`/tarefas/${id}`, { status: true })
        await listar()
      } catch (err) {
        console.error(err)
        alert('Erro ao marcar tarefa')
      }
    }

    const remover = async (id: number) => {
      try {
        await api.delete(`/tarefas/${id}`)
        await listar()
      } catch (err) {
        console.error(err)
        alert('Erro ao remover tarefa')
      }
    }

    onMounted(() => { listar() })

    return { tarefas, loading, marcar, remover }
  }
})
</script>
