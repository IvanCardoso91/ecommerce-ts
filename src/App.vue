<script setup lang="ts">
import AppHeader from '@/components/HeaderComponent.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white">
    <AppHeader />
    <main class="container mx-auto px-4 py-6 flex-1">
      <RouterView />
    </main>
  </div>
</template>
