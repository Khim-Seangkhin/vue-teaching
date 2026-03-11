<script setup>
import NewsCard from '@/components/NewsCard.vue'
import { onMounted, ref } from 'vue'

const data = ref([])
const loading = ref(true)

onMounted(async () => {
    try {
        const res = await fetch('https://reanweb.com/api/teaching/get-news.php')
        data.value = await res.json()
    } catch (e) {
        console.error(e);
    } finally {
        loading.value = false
    }
})
</script>

<template>
  <div v-if="loading">Loading...</div>
  <NewsCard :news="data" />
</template>
