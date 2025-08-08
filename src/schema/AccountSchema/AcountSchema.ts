import { z } from "zod"

export const AccountRole = z.enum(["admin", "users"])

export const AccountSchema = z.object({
    username: z.string().min(3, "atles 3 characters"),
    password: z.string()
    .min(6, "password atles 6 character number")
    .regex(/[a-z]/, "Must include a lowercase letter")
    .regex(/[A-Z]/, "Must include an uppercase letter")
    .regex(/[0-9]/, "Must include a number"),
    role: AccountRole
});

export type AccountInput = z.infer<typeof AccountSchema>