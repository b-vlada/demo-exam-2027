import Fastify from "fastify";
import mongoose from "mongoose";

import { orderRoutes } from "./routes/orders";
import { userRoutes } from "./routes/users";
import { startServer } from './bootstrap';
import { connectDatabase } from './db';

const app = Fastify();

async function start() {
  await connectDatabase();
  await app.register(userRoutes, { prefix: "/api" });
  await app.register(orderRoutes, { prefix: "/api" });
  await startServer(app);
  console.log(`Сервер запущен`);
}

start();
