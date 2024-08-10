import { parse, serialize } from "cookie";

// Function to save a token to cookies
/**
 * Saves the provided token to the browser's cookies.
 * This function should only be executed on the client side.
 * @param {string} token - The token to be saved in the cookies.
 * @returns {boolean} - Returns true if the token was successfully saved, false otherwise.
 */
export const saveTokenToCookies = (token: string): boolean => {
  if (typeof document === "undefined") return false; // Only run on the client side

  const serializedToken = serialize("token", token, {
    httpOnly: false, // Make it accessible from JavaScript
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  });

  document.cookie = serializedToken;
  return true;
};

// Function to get a token from cookies
/**
 * Retrieves the token from the cookies on the client side.
 * @returns {string|null} The token value if found in cookies, otherwise null.
 */
export const getTokenFromCookies = (): string | null => {
  if (typeof document === "undefined") return null; // Only run on the client side

  const cookies = parse(document.cookie || "");
  return cookies.token || null;
};

// Function to delete a token from cookies
/**
 * Deletes the token cookie from the client-side document.
 * @returns {boolean} Returns true if the token cookie was successfully deleted, false otherwise.
 */
export const deleteTokenFromCookies = (): boolean => {
  if (typeof document === "undefined") return false; // Only run on the client side

  const serializedToken = serialize("token", "", {
    httpOnly: false,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: -1,
    path: "/",
  });

  document.cookie = serializedToken;
  return true;
};
