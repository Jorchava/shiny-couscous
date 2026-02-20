<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
    title?: string
    text?: string
    buttonText?: string
    buttonLink?: string
}>()

const isExternal = computed(() => {
    return props.buttonLink?.startsWith('http')
})
</script>

<template>
    <section class="py-12 bg-gray-100">
        <div class="max-w-3xl mx-auto text-center px-6">
            <h2 v-if="title" class="text-2xl font-bold mb-3">
                {{ title }}
            </h2>
            <p v-if="text" class="mb-6 text-gray-700">
                {{ text }}
            </p>
            <component
                v-if="buttonText && buttonLink"
                :is="isExternal ? 'a' : 'NuxtLink'"
                :href="isExternal ? buttonLink : undefined"
                :to="!isExternal ? buttonLink : undefined"
                class="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors">
                {{ buttonText }}
            </component>
        </div>
    </section>
</template>
