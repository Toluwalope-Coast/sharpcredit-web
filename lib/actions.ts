import { getTokenFromCookies } from "@/lib/cookies";

interface ApiResponse<T> {
  data: T;
  message: string;
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const getHeaders = (isToken: boolean): HeadersInit => {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (isToken) {
    const token = getTokenFromCookies("Token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
};

const handleResponse = async <T>(
  response: Response
): Promise<ApiResponse<T>> => {
  const responseData = await response.json();
  if (response.ok) {
    return responseData;
  } else {
    throw new Error(responseData.message || "Request failed");
  }
};

export const postApiRequest = async <T>(
  endpoint: string,
  isToken: boolean,
  body: Record<string, unknown>
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: "POST",
      headers: getHeaders(isToken),
      credentials: "include",
      body: JSON.stringify(body),
    });
    console.log("POST Request successful");
    return handleResponse<T>(response);
  } catch (error) {
    console.error("POST Request failed", error);
    throw error;
  }
};

export const getApiRequest = async <T>(
  endpoint: string,
  isToken: boolean
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: "GET",
      headers: getHeaders(isToken),
      credentials: "include",
    });
    console.log("GET Request successful");
    return handleResponse<T>(response);
  } catch (error) {
    console.error("GET Request failed", error);
    throw error;
  }
};

export const getSingleApiRequest = async <T>(
  endpoint: string
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(endpoint, {
      method: "GET",
      headers: getHeaders(true),
      credentials: "include",
    });
    console.log("GET Request successful");
    return handleResponse<T>(response);
  } catch (error) {
    console.error("GET Request failed", error);
    throw error;
  }
};

export const putApiRequest = async <T>(
  endpoint: string,
  isToken: boolean,
  body: Record<string, unknown>
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: "PUT",
      headers: getHeaders(isToken),
      credentials: "include",
      body: JSON.stringify(body),
    });
    console.log("PUT Request successful");
    return handleResponse<T>(response);
  } catch (error) {
    console.error("PUT Request failed", error);
    throw error;
  }
};

export const deleteApiRequest = async (
  endpoint: string,
  isToken: boolean
): Promise<void> => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: "DELETE",
      headers: getHeaders(isToken),
      credentials: "include",
    });

    if (response.ok) {
      console.log("DELETE Request successful");
    } else {
      const errorData = await response.json();
      throw new Error(errorData.message || "DELETE Request failed");
    }
  } catch (error) {
    console.error("DELETE Request failed", error);
    throw error;
  }
};

export const verifyBorrower = async (
  email: string,
  otp: string
): Promise<boolean> => {
  try {
    const response: Response = await fetch(`${BASE_URL}/api/verify_borrower/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, otp }),
    });

    const data: ApiResponse<null> = await handleResponse(response);
    return data.message === "Verification successful";
  } catch (error) {
    console.error("Verification failed", error);
    return false;
  }
};

export const resendActivationLink = async (email: string): Promise<void> => {
  try {
    const response = await fetch(`${BASE_URL}/auth/users/resend_activation/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error("Failed to resend activation link");
    }

    console.log("Activation link resent successfully");
  } catch (error) {
    console.error("Error resending activation link:", error);
    throw new Error("Failed to resend activation link");
  }
};
