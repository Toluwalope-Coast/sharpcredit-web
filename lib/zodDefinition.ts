import { z } from "zod";

export const userSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    phoneNumber: z
      .string()
      .min(10, "Phone number must be at least 10 characters"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Confirm Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const LoginFormSchema = z.object({
  phoneNumber: z
    .number()
    .min(11, { message: "Phone number must be 11 digits long." }),
  password: z
    .string()
    .min(8, { message: "Be at least 8 characters long" })
    .regex(/[a-zA-Z]/, { message: "Contain at least one letter." })
    .regex(/[0-9]/, { message: "Contain at least one number." })
    .regex(/[^a-zA-Z0-9]/, {
      message: "Contain at least one special character.",
    })
    .trim(),
});

export const LoanFormSchema = z.object({
  phoneNumber: z
    .number()
    .min(11, { message: "Phone number must be 11 digits long." }),

  accountNumber: z
    .number()
    .min(10, { message: "Account number must be 10 digits long." }),

  bankCode: z
    .number()
    .min(3, { message: "Bank code must be at least 3 digits long." }),

  desiredAmount: z.number().min(4, { message: "Desired Amount is required" }),

  duration: z.string().min(1, "Duration is required").trim(),
});

export type FormState =
  | {
      errors?: {
        firstName?: string[];
        lastName?: string[];
        email?: string[];
        password?: string[];
        confirmPassword?: string[];
        phoneNumber?: number[];
        // bankCode?: number[];
        // desiredAmount?: number[];
        // duration?: string[];
        // accountNumber?: number[];
      };
      message?: string;
    }
  | undefined;
