import type { IOrder } from "./order";

export interface IUser {
  _id: string;
  login: string;
  password: string;
  fullName: string;
  phone: string;
  email: string;
  createdAt: string;
  orders?: IOrder[];
  isAdmin?: boolean;
}

export interface IUserInput {
  login: string;
  password: string;
  fullName: string;
  phone: string;
  email: string;
}
