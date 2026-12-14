import { z } from "zod";

export const API_ROUTES = {
  sessions: "/api/sessions",
} as const;

export const CreateSessionResponseSchema = z.object({
  authenticated: z.literal(true),
});
export type CreateSessionResponse = z.infer<typeof CreateSessionResponseSchema>;

export const RevokeSessionResponseSchema = z.void();
export type RevokeSessionResponse = z.infer<typeof RevokeSessionResponseSchema>;

export const SESSION_CONTRACTS = {
  create: {
    method: "POST",
    path: API_ROUTES.sessions,
    response: CreateSessionResponseSchema,
    statuses: [200, 201, 426],
  },
  delete: {
    method: "DELETE",
    path: API_ROUTES.sessions,
    response: RevokeSessionResponseSchema,
    statuses: [204, 426],
  },
} as const;
