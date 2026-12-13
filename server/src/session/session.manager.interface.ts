import type { CreateSessionResult, Session } from "./session.types.js";

export interface SessionManagerInterface {
  create(): Promise<CreateSessionResult>;
  validate(sessionId: string, sessionToken: string): Promise<Session | null>;
  get(sessionId: string): Promise<Session | null>;
  revoke(sessionId: string): Promise<void>;
}
