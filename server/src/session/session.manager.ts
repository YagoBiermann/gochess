import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";

import type {
  Session,
  CreateSessionResult,
  SessionOptions,
  SessionRepository,
  SessionManagerInterface,
} from "./session.types.ts";

export class SessionManager implements SessionManagerInterface {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly options: SessionOptions = {
      ttl: 1000 * 60 * 60 * 24, // 24 hours
    },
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

    this.sessions.create(session);

    return {
      sessionId,
      sessionToken,
    };
  }

  async validate(sessionId: string, sessionToken: string): Promise<Session | null> {
    const session = await this.sessions.findById(sessionId);

    if (!session) {
      return null;
    }

    const now = Date.now();

    if (session.expiresAt <= now) {
      this.sessions.delete(sessionId);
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
