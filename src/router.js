import { createRouter, createWebHashHistory } from "vue-router";
import PlayView from "./views/PlayView.vue";
import AboutView from "./views/AboutView.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", redirect: "/play" },
    { path: "/play", component: PlayView },
    { path: "/about", component: AboutView },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
