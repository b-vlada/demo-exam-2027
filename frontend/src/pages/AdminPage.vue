<template>
  <h1>Админка</h1>

  <div class="orders">
    <OrderCard v-for="order in orders" :key="order._id" :order="order" @updated="getOrders" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { API_URL } from "../constants/api";
import { IOrder } from "../types/order";

import OrderCard from "../components/OrderCard.vue";

const orders = ref<IOrder[]>([]);

async function getOrders() {
  try {
    const response = await fetch(`${API_URL}/orders`);
    orders.value = await response.json();
  } catch (error) {
    console.log(error);
  }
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
