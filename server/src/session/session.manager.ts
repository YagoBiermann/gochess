import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";

import type { Session, CreateSessionResult, SessionOptions } from "./session.types.ts";
import type { SessionManagerInterface } from "./session.manager.interface.ts";
import type { SessionRepositoryInterface } from "./session.repository.interface.ts";

export class SessionManager implements SessionManagerInterface {
  constructor(
    private readonly sessions: SessionRepositoryInterface,
    private readonly options: SessionOptions,
  ) {}

  async create(): Promise<CreateSessionResult> {
    const sessionId = randomUUID();

    const sessionToken = randomBytes(32).toString("hex");

    const now = Date.now();

    const session: Session = {
      id: sessionId,
      tokenHash: this.hashToken(sessionToken),
      createdAt: now,
      expiresAt: now + this.options.ttl,
      lastActivityAt: now,
    };

    await this.sessions.create(session);

    return {
      sessionId,
      sessionToken,
    };
  }

  async authenticate(sessionId: string, sessionToken: string): Promise<Session | null> {
    const session = await this.sessions.findById(sessionId);

    if (!session) {
      return null;
    }

    const now = Date.now();

    if (session.expiresAt <= now) {
      await this.sessions.delete(sessionId);
      return null;
    }

    const receivedHash = this.hashToken(sessionToken);
    const storedHash = Buffer.from(session.tokenHash, "hex");
    const candidateHash = Buffer.from(receivedHash, "hex");

    if (storedHash.length !== candidateHash.length || !timingSafeEqual(storedHash, candidateHash)) {
      return null;
    }

    await this.sessions.update(session);

    return session;
  }

  async get(sessionId: string): Promise<Session | null> {
    const session = await this.sessions.findById(sessionId);

    if (!session || session.expiresAt <= Date.now()) {
      await this.sessions.delete(sessionId);
      return null;
    }

    return session;
  }

  async revoke(sessionId: string): Promise<void> {
    await this.sessions.delete(sessionId);
  }

  private hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
}
