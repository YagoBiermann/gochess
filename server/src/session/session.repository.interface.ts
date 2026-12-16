import type { Session } from "./session.types.js";

export interface SessionRepositoryInterface {
  create(session: Session): Promise<void>;
  findById(sessionId: string): Promise<Session | null>;
  update(session: Session): Promise<void>;
  delete(sessionId: string): Promise<void>;
}
