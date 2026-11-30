<template>
  <h1>Создание заявки</h1>

  <form @submit.prevent="createOrder">
    <select v-model="order.room">
      <option>Аудитория</option>
      <option>Коворкинг</option>
      <option>Кинозал</option>
    </select>

    <input v-model="order.startDate" type="date" />

    <select v-model="order.payment">
      <option>При очном посещении</option>
      <option>Перевод по системе СБП</option>
    </select>

    <button type="submit">Отправить</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { userId } from "../helpers/auth";
import { API_URL } from "../constants/api";
import { IOrder } from "../types/order";

const order = ref<IOrder>({
  userId: "",
  room: "Аудитория",
  startDate: "",
  payment: "При очном посещении",
});

async function createOrder() {
  try {
    order.value.userId = userId.value;

    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      body: JSON.stringify(order.value),
      headers: {
        "Content-Type": "application/json",
      },
    });

    alert(response.ok ? "Создана" : "Ошибка");
  } catch (error) {
    console.log(error);
  }
}
</script>
