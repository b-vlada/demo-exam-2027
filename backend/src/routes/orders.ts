import { Order } from "../models/order";
import { ADMIN_STATUSES, type IOrderInput, type IOrderReviewInput, type IOrderStatusInput } from "../types/order";

import type { TApiHandler, TApiInstance, TApiPlugin, TApiReply, TApiRequest } from "../types/api";

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function getOrders(): ReturnType<TApiHandler> {
  return await Order.find();
}

async function createOrder(request: TApiRequest, reply: TApiReply): ReturnType<TApiHandler> {
  try {
    const order = await Order.create(request.body);

    return reply.code(201).send(order);
  } catch (error) {
    return reply.code(400).send({ error: getErrorMessage(error) });
  }
}

async function updateOrder(request: TApiRequest, reply: TApiReply): ReturnType<TApiHandler> {
  const { status } = (request.body ?? {}) as Partial<IOrderStatusInput>;

  if (typeof status !== "string" || !ADMIN_STATUSES.includes(status)) {
    return reply.code(400).send({ error: "Можно только назначить мероприятие или завершить его" });
  }

  const order = await Order.findOneAndUpdate({ _id: request.params.id }, { $set: { status } }, { new: true });

  if (!order) {
    return reply.code(404).send({ error: "Заявка не найдена" });
  }

  return order;
}

async function addReview(request: TApiRequest, reply: TApiReply): ReturnType<TApiHandler> {
  const { review } = (request.body ?? {}) as Partial<IOrderReviewInput>;

  if (typeof review !== "string") {
    return reply.code(400).send({ error: "Нужен текст отзыва" });
  }

  const order = await Order.findById(request.params.id);

  if (!order) {
    return reply.code(404).send({ error: "Заявка не найдена" });
  }

  if (order.status !== "Завершено" || order.review) {
    return reply.code(400).send({ error: "Отзыв можно оставить только на завершённую заявку" });
  }

  return await Order.findOneAndUpdate({ _id: request.params.id }, { $set: { review } }, { new: true });
}

async function orderRoutes(app: TApiInstance): ReturnType<TApiPlugin> {
  app.get("/orders", getOrders);
  app.post("/orders", createOrder);
  app.patch("/orders/:id", updateOrder);
  app.post("/orders/:id/review", addReview);
}

export { orderRoutes };
