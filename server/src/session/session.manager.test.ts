import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { InMemorySessionRepository } from "./session.repository.js";
import { SessionManager } from "./session.manager.js";

const sessionTtl = 1000;

describe("SessionManager", () => {
  let repository: InMemorySessionRepository;
  let sessionManager: SessionManager;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00.000Z"));

    repository = new InMemorySessionRepository();
    sessionManager = new SessionManager(repository, { ttl: sessionTtl });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("stores only a hash of the generated session token", async () => {
    const result = await sessionManager.create();
    const storedSession = await repository.findById(result.sessionId);

    expect(storedSession).not.toBeNull();
    expect(storedSession?.tokenHash).not.toBe(result.sessionToken);
    expect(storedSession?.expiresAt).toBe(Date.now() + sessionTtl);
  });

  it("propagates repository errors when creating a session", async () => {
    vi.spyOn(repository, "create").mockRejectedValue(new Error("storage unavailable"));

    await expect(sessionManager.create()).rejects.toThrow("storage unavailable");
  });

  it("validates the correct token and rejects an incorrect token", async () => {
    const result = await sessionManager.create();

    await expect(
      sessionManager.authenticate(result.sessionId, result.sessionToken),
    ).resolves.not.toBeNull();
    await expect(sessionManager.authenticate(result.sessionId, "wrong-token")).resolves.toBeNull();
  });

  it("deletes an expired session during validation", async () => {
    const result = await sessionManager.create();
    vi.setSystemTime(Date.now() + sessionTtl);

    await expect(
      sessionManager.authenticate(result.sessionId, result.sessionToken),
    ).resolves.toBeNull();
    await expect(repository.findById(result.sessionId)).resolves.toBeNull();
  });

  it("propagates repository errors when deleting an expired session", async () => {
    const result = await sessionManager.create();
    vi.setSystemTime(Date.now() + sessionTtl);
    vi.spyOn(repository, "delete").mockRejectedValue(new Error("storage unavailable"));

    await expect(
      sessionManager.authenticate(result.sessionId, result.sessionToken),
    ).rejects.toThrow("storage unavailable");
  });

  it("returns null and deletes an expired session when getting it", async () => {
    const result = await sessionManager.create();
    vi.setSystemTime(Date.now() + sessionTtl);

    await expect(sessionManager.get(result.sessionId)).resolves.toBeNull();
    await expect(repository.findById(result.sessionId)).resolves.toBeNull();
  });

  it("revokes a session", async () => {
    const result = await sessionManager.create();

    await sessionManager.revoke(result.sessionId);

    await expect(repository.findById(result.sessionId)).resolves.toBeNull();
  });
});
