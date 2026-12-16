import type { FastifyInstance } from "fastify";
import { APP_ROUTES } from "@gochess/shared";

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

  fastify.post(APP_ROUTES.sessions, controller.create.bind(controller));
  fastify.delete(APP_ROUTES.sessions, controller.delete.bind(controller));
}
