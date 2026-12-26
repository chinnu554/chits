
import { z } from "zod";

export const registerUserValidator = z.object({
    username: z.string()
        .trim()
        .toLowerCase()
        .min(3)
        .max(30),

    email: z.email()
        .trim()
        .toLowerCase(),

    password: z.string()
        .min(8, "Password must contain at least 8 characters")
        .max(128),

    isPrivateAccount: z.boolean().default(false)
});

export const loginValidator = z.object({
    email: z.email()
        .trim()
        .toLowerCase(),

    password: z.string()
        .min(1, "Password is required")
        .max(128),
})

export const usernameValidator = z.object({
    username:z.string()
})