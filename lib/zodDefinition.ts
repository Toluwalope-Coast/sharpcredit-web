import { z } from "zod";

export const SignupFormSchema = z.object({
  firstName: z
    .string()
    .min(2, { message: "Name must be at least 2 characters long." })
    .trim(),
  lastName: z
    .string()
    .min(2, { message: "Name must be at least 2 characters long." })
    .trim(),
  email: z.string().email({ message: "Please enter a valid email." }).trim(),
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
        phoneNumber?: number[];
        // bankCode?: number[];
        // desiredAmount?: number[];
        // duration?: string[];
        // accountNumber?: number[];
      };
      message?: string;
    }
  | undefined;
