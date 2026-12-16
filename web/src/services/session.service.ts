import type { CreateSessionResponse } from "@gochess/shared";
import { SESSION_CONTRACTS } from "@gochess/shared";

export async function createSession(): Promise<CreateSessionResponse> {
  const response = await fetch(SESSION_CONTRACTS.CREATE.path, {
    credentials: "include",
    method: SESSION_CONTRACTS.CREATE.method,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch session");
  }

  return response.json();
}
