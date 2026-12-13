export interface Session {
  id: string;
  tokenHash: string;
  createdAt: number;
  expiresAt: number;
  lastActivityAt: number;
}

export interface CreateSessionResult {
  sessionId: string;
  sessionToken: string;
}

export interface SessionOptions {
  ttl: number;
}
