<script setup lang="ts">
defineProps<{
  title: string
  subtitle: string
}>()
</script>

<template>
  <section class="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white text-center px-6">
    <h1 class="text-5xl font-bold mb-6">{{ title }}</h1>
    <p class="text-xl opacity-80">{{ subtitle }}</p>
  </section>
</template>
