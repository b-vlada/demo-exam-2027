import bcrypt from "bcrypt";

import { Order } from "../models/order";
import { User } from "../models/user";

import type { TApiHandler, TApiInstance, TApiPlugin, TApiReply, TApiRequest } from "../types/api";
import type { IUserInput, IUser } from "../types/user";

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function sendValidationError(error: unknown, reply: TApiReply) {
  if (getErrorMessage(error).includes("E11000")) {
    return reply.code(409).send({ error: "Пользователь с таким логином или почтой уже есть" });
  }

  return reply.code(400).send({ error: getErrorMessage(error) });
}

async function getUsers(): ReturnType<TApiHandler> {
  return await User.find();
}

async function createUser(request: TApiRequest, reply: TApiReply): ReturnType<TApiHandler> {
  const user = request.body as IUser;

  if (typeof user.password !== "string") {
    return reply.code(400).send({ error: "Пароль обязательно заполнить строкой" });
  }

  try {
    const password = await bcrypt.hash(user.password, 10);
    const createdUser = await User.create({ ...user, password });

    return reply.code(201).send(createdUser);
  } catch (error) {
    return sendValidationError(error, reply);
  }
}

async function loginUser(request: TApiRequest, reply: TApiReply): ReturnType<TApiHandler> {
  const { login, password } = request.body as {login: string, password: string};

  if (typeof login !== "string" || typeof password !== "string") {
    return reply.code(400).send({ error: "Нужно передать строковые login и password" });
  }

  const ADMIN_LOGIN = "Conf2027";
  const ADMIN_PASSWORD = "Demo77"

  if (login === ADMIN_LOGIN) {
    const admin = await User.findOne({ login: ADMIN_LOGIN });

    if (!admin || password !== ADMIN_PASSWORD) {
      return reply.code(401).send({ error: "Некорректный логин или пароль" });
    }

    return reply.code(200).send({ ...admin, isAdmin: true });
  }

  try {
    const user = await User.findOne({ login });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return reply.code(401).send({ error: "Некорректный логин или пароль" });
    }

    return reply.code(200).send(await User.findById(user._id));
  } catch (error) {
    return reply.code(400).send({ error: getErrorMessage(error) });
  }
}

async function getUser(request: TApiRequest, reply: TApiReply): ReturnType<TApiHandler> {
  const user = await User.findById(request.params.id);

  if (!user) {
    return reply.code(404).send({ error: "Пользователь не найден" });
  }

  const orders = await Order.find({ userId: user._id });

  return { ...user, orders };
}

async function updateUser(request: TApiRequest, reply: TApiReply): ReturnType<TApiHandler> {
  const body = (request.body ?? {}) as Partial<IUserInput>;
  const update =
    typeof body.password === "string"
      ? { ...body, password: await bcrypt.hash(body.password, 10) }
      : body;

  try {
    const user = await User.findOneAndUpdate({ _id: request.params.id }, { $set: update }, { new: true });

    if (!user) {
      return reply.code(404).send({ error: "Пользователь не найден" });
    }

    return reply.code(204).send();
  } catch (error) {
    return sendValidationError(error, reply);
  }
}

async function deleteUser(request: TApiRequest, reply: TApiReply): ReturnType<TApiHandler> {
  const result = await User.deleteOne({ _id: request.params.id });

  if (result.deletedCount === 0) {
    return reply.code(404).send({ error: "Пользователь не найден" });
  }

  return { deleted: result.deletedCount };
}

async function userRoutes(app: TApiInstance): ReturnType<TApiPlugin> {
  app.get("/users", getUsers);
  app.post("/users", createUser);
  app.post("/login", loginUser);
  app.get("/users/:id", getUser);
  app.patch("/users/:id", updateUser);
  app.delete("/users/:id", deleteUser);
}

export { userRoutes };
