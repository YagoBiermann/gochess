import type { Session } from "../session/session.types.ts";

declare module "fastify" {
  interface FastifyRequest {
    session: Session | null;
  }
}

export interface AuthenticatedRequest extends FastifyRequest {
  session: Session;
}
