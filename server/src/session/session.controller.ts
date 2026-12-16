import type { FastifyReply, FastifyRequest } from "fastify";
import type { CreateSessionResponse } from "@gochess/shared";

import type { SessionManagerInterface } from "./session.manager.interface.js";
import type { CookieSerializeOptions } from "@fastify/cookie";

interface SessionCookieOptions {
  ttl: number;
  secure: boolean;
}

export class SessionController {
  constructor(
    private readonly sessionManager: SessionManagerInterface,
    private readonly options: SessionCookieOptions,
  ) {}

  async create(request: FastifyRequest, reply: FastifyReply) {
    const sessionId = request.cookies.gc_session_id;
    const sessionToken = request.cookies.gc_session_token;
    const response: CreateSessionResponse = {
      authenticated: true,
    };

    // Reutiliza uma sessão válida.
    if (sessionId && sessionToken) {
      const session = await this.sessionManager.authenticate(sessionId, sessionToken);

      if (session) {
        return reply.code(200).send(response);
      }
    }

    const result = await this.sessionManager.create();

    const cookieOptions: CookieSerializeOptions = {
      httpOnly: true,
      secure: this.options.secure,
      sameSite: "lax" as const,
      path: "/",
      expires: new Date(Date.now() + this.options.ttl),
      maxAge: Math.floor(this.options.ttl / 1000),
    };

    if (process.env.COOKIE_DOMAIN) {
      cookieOptions.domain = process.env.COOKIE_DOMAIN;
    }

    reply.setCookie("gc_session_id", result.sessionId, cookieOptions);
    reply.setCookie("gc_session_token", result.sessionToken, cookieOptions);

    return reply.code(201).send(response);
  }

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const sessionId = request.cookies.gc_session_id;

    if (sessionId) {
      await this.sessionManager.revoke(sessionId);
    }

    const cookieOptions: CookieSerializeOptions = { path: "/" };

    if (process.env.COOKIE_DOMAIN) {
      cookieOptions.domain = process.env.COOKIE_DOMAIN;
    }

    reply.clearCookie("gc_session_id", cookieOptions);
    reply.clearCookie("gc_session_token", cookieOptions);

    return reply.code(204).send();
  }
}
