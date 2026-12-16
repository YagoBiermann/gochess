import type { SessionRepositoryInterface } from "./session.repository.interface.js";
import type { Session } from "./session.types.js";

export class InMemorySessionRepository implements SessionRepositoryInterface {
  private sessions = new Map<string, Session>();

  async create(session: Session): Promise<void> {
    this.sessions.set(session.id, session);
  }

  async update(session: Session): Promise<void> {
    this.sessions.set(session.id, session);
  }

  async findById(sessionId: string): Promise<Session | null> {
    return this.sessions.get(sessionId) ?? null;
  }

  async delete(sessionId: string): Promise<void> {
    this.sessions.delete(sessionId);
  }
}
