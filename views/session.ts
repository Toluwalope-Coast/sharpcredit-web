import { setCookie, destroyCookie, parseCookies } from "nookies";
import jwt from "jsonwebtoken";

// Define the secret key (use environment variable in production)
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

// Define the cookie name
const COOKIE_NAME = "authToken";

// Function to login (set JWT in cookies)
export const login = (res: any, userId: string): void => {
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "30d" });

  setCookie({ res }, COOKIE_NAME, token, {
    maxAge: 30 * 24 * 60 * 60, // 30 days
    path: "/",
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
};

// Function to logout (destroy JWT in cookies)
export const logout = (res: any): void => {
  destroyCookie({ res }, COOKIE_NAME, { path: "/" });
};

// Function to verify the session (retrieve and verify JWT)
export const verifySession = (req: any): { userId: string | null } => {
  const cookies = parseCookies({ req });
  const token = cookies[COOKIE_NAME];

  if (!token) {
    return { userId: null };
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    return { userId: decoded.userId };
  } catch (error) {
    console.error("Invalid token:", error);
    return { userId: null };
  }
};
