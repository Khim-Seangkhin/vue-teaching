<script setup>
import NewsCard from '@/components/NewsCard.vue';
import { onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

const data = ref([])
const loading = ref(true)
const route = useRoute()

const getData = async (id) => {
    try {
        const res = await fetch(`https://reanweb.com/api/teaching/get-news.php?mid=${id}`)
        data.value = await res.json()
    } catch (e) {
        console.error(e);
    } finally {
        loading.value = false
    }
}

onMounted(() => getData(route.params.id))

watch(
    () => route.params.id, 
    (id) => {
        getData(id)
    }, 
    { immediate: true }
)

</script>

<template>
    <div v-if="loading">Loading...</div>
    <div v-else-if="data.length === 0">No data found!</div>
    <NewsCard :news="data" />
</template>