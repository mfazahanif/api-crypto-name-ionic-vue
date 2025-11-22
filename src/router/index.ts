import { createRouter, createWebHistory } from "@ionic/vue-router";
import { RouteRecordRaw } from "vue-router";

const routes: Array<RouteRecordRaw> = [
  { path: "/", redirect: "/crypto" },
  { path: "/crypto", component: () => import("../views/CryptoList.vue") },
  { path: "/:pathMatch(.*)*", redirect: "/crypto" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
