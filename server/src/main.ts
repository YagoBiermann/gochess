import Fastify from "fastify";
import cookie from "@fastify/cookie";

import { sessionRoutes } from "./session/session.routes.js";
import { SessionManager } from "./session/session.manager.js";
import { InMemorySessionRepository } from "./session/session.repository.js";

const app = Fastify({
  logger: true,
});

const sessionTtl = 1000 * 60 * 60 * 24; // 24 horas

const sessionRepository = new InMemorySessionRepository();

const sessionManager = new SessionManager(sessionRepository, { ttl: sessionTtl });

await app.register(cookie);

await app.register(sessionRoutes, {
  sessionManager,
  ttl: sessionTtl,
  secure: process.env.NODE_ENV === "production",
});

await app.listen({
  port: 3000,
  host: "0.0.0.0",
});
