<template>
  <TheHeader />

  <main class="main">
    <RouterView />
  </main>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { getUserFromLocalStorage, isAuth, isAdmin } from "./helpers/auth";
import TheHeader from "./components/TheHeader.vue";

const router = useRouter();

onMounted(() => {
  getUserFromLocalStorage();
  if (isAuth.value && !isAdmin.value) router.push("/profile");
  if (isAuth.value && isAdmin.value) router.push("/admin");
});
</script>

<style scoped>
.main {
  padding: 16px;
}
</style>
