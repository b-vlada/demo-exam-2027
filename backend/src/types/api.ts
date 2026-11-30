import type { FastifyInstance, FastifyReply, FastifyRequest, RegisterOptions } from "fastify";

export type TApiInstance = FastifyInstance;

export type TApiPlugin = (instance: TApiInstance, options?: TApiRegisterOptions) => Promise<void>;

export type TApiRequest<TParams = Record<string, string>> = FastifyRequest<TParams>;

export type TApiReply = FastifyReply;

export type TApiRegisterOptions = RegisterOptions;

export type TApiHandler<TParams = Record<string, string>> = (
  request: TApiRequest<TParams>,
  reply: TApiReply,
) => Promise<unknown>;
