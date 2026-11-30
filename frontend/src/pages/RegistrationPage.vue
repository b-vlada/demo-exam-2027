<template>
  <h1>Регистрация</h1>

  <form @submit.prevent="createUser">
    <input v-model="user.login" placeholder="Логин от 6 символов" />
    <input v-model="user.email" placeholder="Почта" />
    <input v-model="user.phone" placeholder="Телефон в формате 8(900)123-45-67" />
    <input v-model="user.fullName" placeholder="ФИО" />
    <input v-model="user.password" placeholder="Пароль от 8 символов" />

    <button type="submit">Создать пользователя</button>

    <RouterLink to="/login">Уже зарегистрированы? Войти</RouterLink>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { IUserInput } from "../types/user";
import { API_URL } from "../constants/api";

const user = ref<IUserInput>({
  login: "",
  email: "",
  phone: "",
  fullName: "",
  password: "",
});

async function createUser() {
  try {
    const response = await fetch(`${API_URL}/users`, {
      method: "POST",
      body: JSON.stringify(user.value),
      headers: {
        "Content-Type": "application/json",
      },
    });

    alert(response.ok ? "Создан" : "Ошибка");
  } catch (error) {
    console.log(error);
  }
}
</script>
