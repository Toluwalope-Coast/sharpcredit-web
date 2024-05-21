// pages/api/login.ts
import { NextApiRequest, NextApiResponse } from "next";
import { login } from "@/views/session";

const loginHandler = (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === "POST") {
    const { userId } = req.body;
    login(res, userId);
    res.status(200).json({ message: "Login successful" });
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
};

export default loginHandler;
