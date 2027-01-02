import * as z from "zod";

export const registerSchema = z.strictObject({
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be at most 30 characters")
    .regex(/^[A-Za-z0-9_]+$/, "Username can only contain letters, numbers and _"),
  email: z
    .email("Invalid email address")
    .max(255, "Email must be at most 255 characters")
    .toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password must be at most 128 characters")
    .regex(/[A-Z]/, "Password must include an uppercase letter")
    .regex(/[a-z]/, "Password must include a lowercase letter")
    .regex(/[0-9]/, "Password must include a number")
    .regex(/[^A-Za-z0-9]/, "Password must include a special character"),
  phoneNumber: z
    .string()
    .regex(/^\+?[0-9]{7,14}$/, "Invalid phone number")
    .optional(),
});


export const loginSchema= z.strictObject({
  email: z.email("Invalid email address").toLowerCase(),
  password: z.string().min(1, "Password is required").max(128, "Password must be at most 128 characters"),

})

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
