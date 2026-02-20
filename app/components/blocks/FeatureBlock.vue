<script setup lang="ts">
type Feature = {
  title: string
  description?: string
  icon?: string
}

defineProps<{
  features: Feature[]
}>()
</script>

<template>
    <section class="py-12 px-6">
        <div class="max-w-5xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <article 
                v-for="f in features"
                :key="f.title"
                class="p-6 bg-white rounded-lg shadow text-center">
                <div v-if="f.icon" class="text-4xl mb-4">
                    {{ f.icon }}
                </div>
                <h3 class="text-xl font-semibold mb-2">
                    {{ f.title }}
                </h3>
                <p v-if="f.description" class="text-sm text-gray-600">
                    {{ f.description }}
                </p>
            </article>
        </div>
    </section>
</template>
