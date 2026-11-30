import mongoose from "mongoose";

import type { IOrder } from "../types/order";

const orderSchema = new mongoose.Schema<IOrder>(
  {
    userId: {
      type: mongoose.Types.ObjectId,
      required: true,
      ref: "User",
    },
    room: {
      type: String,
      required: true,
      enum: ["Аудитория", "Коворкинг", "Кинозал"],
    },
    startDate: {
      type: Date,
      required: true,
    },
    payment: {
      type: String,
      required: true,
      enum: ["При очном посещении", "Перевод по системе СБП"],
    },
    status: {
      type: String,
      required: true,
      enum: ["Новая", "Мероприятие назначено", "Завершено"],
      default: "Новая",
    },
    review: {
      type: String,
    },
  },
  { timestamps: true },
);

orderSchema.set({ strict: false });

export const Order = mongoose.model<IOrder>("Order", orderSchema);
