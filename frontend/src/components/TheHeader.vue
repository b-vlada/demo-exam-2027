<template>
  <header class="header">
    <nav class="nav">
      <RouterLink to="/" class="link" v-if="!isAuth">Регистрация</RouterLink>
      <RouterLink to="/login" class="link" v-if="!isAuth">Вход</RouterLink>
      <RouterLink to="/profile" class="link" v-if="isAuth">Профиль</RouterLink>
      <RouterLink to="/order" class="link" v-if="isAuth">Создать заявку</RouterLink>
      <RouterLink to="/admin" class="link" v-if="isAuth && isAdmin">Админка</RouterLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { isAuth, isAdmin } from "../helpers/auth";
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 12px 16px;
  background: var(--color-black);
  color: var(--color-white);
}

.nav {
  display: flex;
  gap: 12px;
}

.link {
  color: var(--color-gray);
}

.link.router-link-active {
  color: var(--color-white);
}
</style>
