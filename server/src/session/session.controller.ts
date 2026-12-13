import type { FastifyReply, FastifyRequest } from "fastify";
import type { CreateSessionResponse } from "@gochess/shared";

import type { SessionManagerInterface } from "./session.types.js";

interface SessionControllerOptions {
  ttl: number;
  secure: boolean;
}

export class SessionController {
  constructor(
    private readonly sessionManager: SessionManagerInterface,
    private readonly options: SessionControllerOptions,
  ) {}

  async create(request: FastifyRequest, reply: FastifyReply) {
    const sessionId = request.cookies.gc_session_id;
    const sessionToken = request.cookies.gc_session_token;
    const response: CreateSessionResponse = {
      authenticated: true,
    };

    // Reutiliza uma sessão válida.
    if (sessionId && sessionToken) {
      const session = await this.sessionManager.validate(sessionId, sessionToken);

      if (session) {
        return reply.code(200).send(response);
      }
    }

    const result = await this.sessionManager.create();

    const cookieOptions = {
      httpOnly: true,
      secure: this.options.secure,
      sameSite: "lax" as const,
      path: "/",
      maxAge: Math.floor(this.options.ttl / 1000),
    };

    reply.setCookie("gc_session_id", result.sessionId, cookieOptions);

    reply.setCookie("gc_session_token", result.sessionToken, cookieOptions);

    return reply.code(201).send(response);
  }

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const sessionId = request.cookies.gc_session_id;

    if (sessionId) {
      await this.sessionManager.revoke(sessionId);
    }

    reply.clearCookie("gc_session_id", { path: "/" });
    reply.clearCookie("gc_session_token", { path: "/" });

    return reply.code(204).send();
  }
}
