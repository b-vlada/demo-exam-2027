<template>
  <div class="card">
    <div>
      <div>{{ props.order.room }}</div>
      <div>{{ formattedDate }}</div>
      <div>
        <b>{{ props.order.status }}</b>
      </div>
      <div v-if="props.order.review">Отзыв: {{ props.order.review }}</div>
    </div>

    <div v-if="isAdmin && !props.order.review">
      <div>Установить статус</div>

      <div class="buttons">
        <button @click="setOrderStatus('Мероприятие назначено')">Мероприятие назначено</button>
        <button @click="setOrderStatus('Завершено')">Завершено</button>
      </div>
    </div>

    <div v-if="props.order.status === 'Завершено' && !props.order.review && !isAdmin">
      <form @submit.prevent="createReview">
        <textarea v-model="review" placeholder="Оставьте отзыв" rows="3"></textarea>
        <button type="submit">Отправить</button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { IOrder, TOrderStatus } from "../types/order";
import { isAdmin } from "../helpers/auth";
import { API_URL } from "../constants/api";

interface IProps {
  order: IOrder;
}

const props = defineProps<IProps>();
const emit = defineEmits(["updated"]);

const review = ref("");

const formattedDate = computed(() => {
  const date = new Date(props.order.startDate);
  return `${date.toLocaleDateString()} г.`;
});

async function setOrderStatus(status: TOrderStatus) {
  try {
    const response = await fetch(`${API_URL}/orders/${props.order._id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    alert(response.ok ? "Статус обновлён" : "Ошибка");
    if (response.ok) emit("updated");
  } catch (error) {
    console.log(error);
  }
}

async function createReview() {
  try {
    const response = await fetch(`${API_URL}/orders/${props.order._id}/review`, {
      method: "POST",
      body: JSON.stringify({ review: review.value }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    alert(response.ok ? "Отзыв оставлен" : "Ошибка");
    if (response.ok) emit("updated");
  } catch (error) {
    console.log(error);
  }
}
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background-color: var(--color-gray);
  border-radius: 16px;
  padding: 16px;
}

.buttons {
  display: flex;
  gap: 12px;
}
</style>
