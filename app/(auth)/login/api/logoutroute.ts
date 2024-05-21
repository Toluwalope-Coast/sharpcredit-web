// pages/api/logout.ts
import { logout } from "@/views/session";
import { NextApiRequest, NextApiResponse } from "next";

const logoutHandler = (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === "POST") {
    logout(res);
    res.status(200).json({ message: "Logout successful" });
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
};

export default logoutHandler;
