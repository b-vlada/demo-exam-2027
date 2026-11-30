import cors from '@fastify/cors';

import type { FastifyInstance } from 'fastify';

const PORT = 3000;

const HOST = '127.0.0.1';

async function startServer(app: FastifyInstance): Promise<void> {
  await app.register(cors, { origin: true });
  await app.listen({ port: PORT, host: HOST });
  console.log('Сервер запущен на http://localhost:' + String(PORT));
}

export { HOST, PORT, startServer };
