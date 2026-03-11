<script setup>
import { useRouter } from 'vue-router';

const router = useRouter()

const prop = defineProps({
    news: {
        type: Object,
        // required: true
    }
})

const newsDetail = (id) => {
    router.push({
        name: 'news_detail',
        params: {
            nid: id
        }
    })
}

</script>

<template>
    <section class="px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div 
                v-for="item in prop.news" :key="item.id" @click="newsDetail(item.id)"
                class="bg-white shadow border rounded-xl"
            >
                <img :src="item.img" alt="" class="w-full h-40 object-cover rounded-xl">
                <p class="p-4 tex-sm">{{ item.title }}</p>
            </div>

        </div>
    </section>
</template>