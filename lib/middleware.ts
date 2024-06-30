// Example middleware for API route protection
import { NextApiRequest, NextApiResponse } from "next";
import { verifySession } from "./session";

export const authMiddleware = (
  handler: (req: NextApiRequest, res: NextApiResponse, userId: string) => void
) => {
  return (req: NextApiRequest, res: NextApiResponse) => {
    const { userId } = verifySession(req);

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    return handler(req, res, userId);
  };
};
