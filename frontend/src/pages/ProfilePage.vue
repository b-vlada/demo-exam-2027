<template>
  <h1>Личный кабинет</h1>
  <button v-if="isAuth" @click="logout" class="link">Выход</button>
  <div v-else>Вы не авторизованы</div>

  <div class="orders">
    <OrderCard v-for="order in orders" :key="order._id" :order="order" @updated="getOrders" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { userId, isAuth, deleteUser } from "../helpers/auth";
import { API_URL } from "../constants/api";
import { IOrder } from "../types/order";

import OrderCard from "../components/OrderCard.vue";

const router = useRouter();

const orders = ref<IOrder[]>([]);

async function getOrders() {
  try {
    const response = await fetch(`${API_URL}/orders`);
    orders.value = await response.json();
  } catch (error) {
    console.log(error);
  }
}

function logout() {
  deleteUser();
  router.push("/");
}

onMounted(async () => {
  await getOrders();
});
</script>

<style scoped>
.orders {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
