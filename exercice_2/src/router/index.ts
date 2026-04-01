import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  // DÉBUT DU BLOC SUR LEQUEL SE CONCENTRER

  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
  ],
  // FIN DU BLOC SUR LEQUEL SE CONCENTRER
});

export default router;
