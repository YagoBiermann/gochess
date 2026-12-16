import Fastify from "fastify";
import cookie from "@fastify/cookie";
import { config as loadEnv } from "dotenv";
import { fileURLToPath } from "node:url";

import { sessionRoutes } from "./session/session.routes.js";
import { SessionManager } from "./session/session.manager.js";
import { InMemorySessionRepository } from "./session/session.repository.js";

loadEnv({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const isProduction = process.env.NODE_ENV === "production";
const trustedProxy = process.env.TRUST_PROXY;

if (isProduction && !trustedProxy) {
  throw new Error("TRUST_PROXY must identify the trusted reverse proxy in production.");
}

const app = Fastify({
  logger: true,
  trustProxy: trustedProxy || false,
  connectionTimeout: 10000,
  genReqId: () => crypto.randomUUID(),
  maxParamLength: 1000,
  forceCloseConnections: true,
});

app.addHook("onRequest", async (request, reply) => {
  if (isProduction && request.protocol !== "https") {
    return reply.code(426).send({
      error: "HTTPS_REQUIRED",
      message: "Use HTTPS to access this service.",
    });
  }
});

const sessionTtl = 1000 * 60 * 60 * 24; // 24 horas

const sessionRepository = new InMemorySessionRepository();
const sessionManager = new SessionManager(sessionRepository, { ttl: sessionTtl });

await app.register(cookie);

await app.register(sessionRoutes, {
  sessionManager,
  ttl: sessionTtl,
  secure: isProduction,
});

await app.listen({
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
  host: process.env.HOST || "localhost",
});
