<script setup>
import { RouterLink, RouterView } from "vue-router";
import Navbar from "./components/Navbar.vue";
import NewsBox from "./components/NewsCard.vue";
</script>

<template>
  <div class="max-w-5xl mx-auto">
    <Navbar />
    <NewsBox />

    <main class="my-7">
      <RouterView />
    </main>
  
  </div>
</template>
