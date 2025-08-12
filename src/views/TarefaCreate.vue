<template>
  <div>
    <h2>Criar Tarefa</h2>
    <form @submit.prevent="criar">
      <div style="margin-bottom:8px">
        <label for="titulo">Título</label><br/>
        <input id="titulo" v-model="titulo" required />
      </div>
      <div style="margin-bottom:8px">
        <label for="descricao">Descrição</label><br/>
        <textarea id="descricao" v-model="descricao" rows="4"></textarea>
      </div>
      <button type="submit">Salvar</button>
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import api from '../services/api'

export default defineComponent({
  setup(_, { router }) {
    const titulo = ref('')
    const descricao = ref('')

    const criar = async () => {
      try {
        await api.post('/tarefas', { titulo: titulo.value, descricao: descricao.value })
        alert('Tarefa criada')
        window.location.href = '/' // redireciona
      } catch (err) {
        console.error(err)
        alert('Erro ao criar tarefa')
      }
    }

    return { titulo, descricao, criar }
  }
})
</script>
