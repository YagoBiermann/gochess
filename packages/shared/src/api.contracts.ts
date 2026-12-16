import { z } from "zod";

export const APP_ROUTES = {
  sessions: "/api/sessions",
  WS: "/ws",
} as const;

export const CreateSessionResponseSchema = z.object({
  authenticated: z.literal(true),
});
export type CreateSessionResponse = z.infer<typeof CreateSessionResponseSchema>;

export const RevokeSessionResponseSchema = z.void();
export type RevokeSessionResponse = z.infer<typeof RevokeSessionResponseSchema>;

export const SESSION_CONTRACTS = {
  CREATE: {
    method: "POST",
    path: APP_ROUTES.sessions,
    response: CreateSessionResponseSchema,
    statuses: [200, 201, 426],
  },
  REVOKE: {
    method: "DELETE",
    path: APP_ROUTES.sessions,
    response: RevokeSessionResponseSchema,
    statuses: [204, 426],
  },
} as const;
