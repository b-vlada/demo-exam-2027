import { createRouter, createWebHashHistory } from "vue-router";

import RegistrationPage from "../pages/RegistrationPage.vue";
import LoginPage from "../pages/LoginPage.vue";
import ProfilePage from "../pages/ProfilePage.vue";
import OrderCreatePage from "../pages/OrderCreatePage.vue";
import AdminPage from "../pages/AdminPage.vue";

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", name: "registration", component: RegistrationPage },
    { path: "/login", name: "login", component: LoginPage },
    { path: "/profile", name: "profile", component: ProfilePage },
    { path: "/order", name: "order", component: OrderCreatePage },
    { path: "/admin", name: "admin", component: AdminPage },
  ],
});
