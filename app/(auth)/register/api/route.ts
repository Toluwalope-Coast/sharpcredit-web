// pages/api/signup.ts
import { NextApiRequest, NextApiResponse } from "next";
import jwt from "jsonwebtoken";
import { userSchema } from "@/lib/zodDefinition";
import { signup } from "@/app/action/auth";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const signupHandler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === "POST") {
    try {
      const result = userSchema.safeParse(req.body);

      if (!result.success) {
        return res.status(400).json({ errors: result.error.errors });
      }

      const { firstName, lastName, email, phoneNumber, password } = result.data;

      // Use the signup function to create a new user and get the user ID
      const userId = await signup({
        firstName,
        lastName,
        email,
        phoneNumber,
        password,
      });

      // Generate a token for the user
      const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "30d" });

      res.status(200).json({ token });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
};

export default signupHandler;
