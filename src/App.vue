<template>
  <div class="container">
    <nav style="padding:12px; border-bottom:1px solid #eee">
      <router-link to="/">Lista</router-link>
      <span style="margin:0 8px">|</span>
      <router-link to="/criar">Criar</router-link>
    </nav>
    <main style="padding:16px">
      <router-view />
    </main>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({})
</script>
