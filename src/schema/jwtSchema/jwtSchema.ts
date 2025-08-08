// src/schemas/jwtSchema.ts
import { z } from "zod";

export const JWTPayloadSchema = z.object({
  id: z.string(),
  role: z.union([z.literal("admin"), z.literal("users")]),
});

export type JWTPayload = z.infer<typeof JWTPayloadSchema>;
