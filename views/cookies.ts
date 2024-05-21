import { setCookie, destroyCookie, parseCookies } from "nookies";

// Utility type to define a generic error handler
type ErrorHandler = (error: unknown) => void;

const defaultErrorHandler: ErrorHandler = (error) => {
  console.error("Cookie operation error:", error);
};

// Function to save token into browser cookies
export const saveTokenToCookies = (
  cookieName: string,
  cookieValue: string,
  errorHandler: ErrorHandler = defaultErrorHandler
): boolean => {
  try {
    // Set the token in cookies
    setCookie(null, cookieName, cookieValue, {
      maxAge: 30 * 24 * 60 * 60, // Cookie expiration time (30 days)
      path: "/", // Cookie path
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      sameSite: "lax", // CSRF protection
    });

    return true; // Return true indicating successful saving of token
  } catch (error) {
    errorHandler(error);
    return false; // Return false if an error occurs
  }
};

// Arrow function to retrieve token from browser cookies
export const getTokenFromCookies = (cookieName: string): string | null => {
  // Get cookies from the browser
  const cookies = parseCookies();

  // Extract the token from cookies based on the specified cookie name
  const token = cookies[cookieName];

  // Return the auth token or null if not found
  return token || null;
};

// Function to delete authentication-related cookies
export const deleteTokensFromCookies = (
  cookieNames: string[],
  errorHandler: ErrorHandler = defaultErrorHandler
): boolean => {
  try {
    cookieNames.forEach((cookieName) => {
      destroyCookie(null, cookieName, {
        path: "/",
      });
    });
    return true;
  } catch (error) {
    errorHandler(error);
    return false;
  }
};
