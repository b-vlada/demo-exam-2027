export type TOrderRoom = "Аудитория" | "Коворкинг" | "Кинозал";

export type TOrderPayment = "При очном посещении" | "Перевод по системе СБП";

export type TOrderStatus = "Новая" | "Мероприятие назначено" | "Завершено";

export interface IOrder {
  _id?: string;
  userId: string;
  room: TOrderRoom;
  startDate: string;
  payment: TOrderPayment;
  status?: TOrderStatus;
  review?: string;
  createdAt?: string;
}
