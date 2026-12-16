import type { FastifyRequest, FastifyReply } from "fastify";
import type { SessionManagerInterface } from "../session/session.manager.interface.js";

export function authenticate(sessionManager: SessionManagerInterface) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const sessionId = request.cookies.gc_session_id;
    const sessionToken = request.cookies.gc_session_token;

    if (!sessionId || !sessionToken) {
      return reply.code(401).send({
        message: "Unauthorized",
      });
    }

    const session = await sessionManager.authenticate(sessionId, sessionToken);

    if (!session) {
      return reply.code(401).send({
        message: "Invalid session",
      });
    }

    request.session = session;
  };
}
