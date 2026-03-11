import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/views/Myhome.vue"),
      meta: {
        title: "Home",
      },
    },
    {
      path: "/category/:id",
      name: "by_category",
      component: () => import('@/views/ByCategory.vue'),
      meta: {
        title: "By category",
      },
    },
    {
      path: "/news-detail/:nid",
      name: "news_detail",
      component: () => import('@/views/NewsDatail.vue'),
      props: true,
      meta: {
        title: "News detail",
      },
    },
  ],
});

router.beforeEach((to, from, next) => {
  document.title = to.meta.title;
  next();
});

export default router;
