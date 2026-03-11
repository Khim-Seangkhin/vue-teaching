<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const data = ref([])
const loading = ref(true)
const route = useRoute()

onMounted(async () => {
    try {
        const res = await fetch(`https://reanweb.com/api/teaching/get-news-detail.php?id=${route.params.nid}`)
        data.value = await res.json()
    } catch (e) {
        console.error(e); 
    } finally {
        loading.value = false
    }
})

</script>

<template>
    <div class="max-w-xl mx-auto px-4 space-y-4">
        <div v-if="loading">Loading...</div>
        <div v-else>
            <p class="text-base font-semibold ">
                {{ data.title }}
            </p>
            <div class="w-full text-sm leading-7" v-html="data.des"></div>
        </div>
    </div>
</template>