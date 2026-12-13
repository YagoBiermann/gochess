import type { FastifyInstance } from "fastify";
import { API_ROUTES } from "@gochess/shared";

import { SessionController } from "./session.controller.js";
import type { SessionManagerInterface } from "./session.manager.interface.js";

interface SessionRoutesOptions {
  sessionManager: SessionManagerInterface;
  ttl: number;
  secure: boolean;
}

export async function sessionRoutes(fastify: FastifyInstance, options: SessionRoutesOptions) {
  const controller = new SessionController(options.sessionManager, {
    ttl: options.ttl,
    secure: options.secure,
  });

  fastify.post(API_ROUTES.sessions, controller.create.bind(controller));
  fastify.delete(API_ROUTES.sessions, controller.delete.bind(controller));
}
