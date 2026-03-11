<script setup>
import {ref, onMounted} from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const data = ref([])
const loading = ref(true)
const route = useRoute()

onMounted(async () => {
    try {
        const res = await fetch('https://reanweb.com/api/teaching/get-menu.php')
        data.value = await res.json()
    } catch (e) {
        console.error(e);
    } finally {
        loading.value = false
    }
})

</script>

<template>
    <header class="bg-white py-4 sticky top-0 z-10">
        <nav class="">
            <div class="">
                <ul class="flex justify-center gap-x-3 md:gap-x-4 text-sm md:text-base font-semibold">
                    <li>
                        <RouterLink to="/">ទំព័រដើម</RouterLink>
                    </li>
                    <li v-if="loading">Loading...</li>
                    <li v-else v-for="item in data" :key="item.id" class="hover:text-red-500 transition">
                        <RouterLink :to="{name:'by_category', params:{id: item.id}}">{{ item.name }}</RouterLink>
                    </li>
                </ul>
            </div>
        </nav>
    </header>
</template>

<style scoped>
.router-link-active{
    color: #ef4444 !important;
    border-bottom: 1px solid #ef4444;
    padding-bottom: 4px;
}
</style>