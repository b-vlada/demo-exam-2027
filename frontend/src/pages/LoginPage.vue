<template>
  <h1>Вход</h1>

  <form @submit.prevent="login">
    <input v-model="loginData.login" placeholder="Логин" />
    <input v-model="loginData.password" placeholder="Пароль" />

    <button type="submit">Войти</button>
  </form>

  <RouterLink to="/">Еще не зарегистрированы? Регистрация</RouterLink>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { API_URL } from "../constants/api";
import { IUser } from "../types/user";
import { saveUser } from "../helpers/auth";

const router = useRouter();

const loginData = ref({
  login: "",
  password: "",
});

async function login() {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      body: JSON.stringify(loginData.value),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      const data: IUser = await response.json();
      saveUser(data);
      router.push("/profile");
    } else {
      alert("Ошибка логина");
    }
  } catch (error) {
    console.log(error);
  }
}
</script>

<style scoped></style>
