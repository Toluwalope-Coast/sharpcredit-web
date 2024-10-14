/**
 * PasswordRecoveryPage Component
 *
 * This component handles the verification of a user's email and OTP
 * (One-Time Password) through URL query parameters. It also manages the state
 * for loading, error messages, and email verification.
 *
 * Flow:
 * 1. Extracts the "email" and "otp" query parameters from the URL.
 * 2. If either parameter is missing, an error message is displayed.
 * 3. Sends a verification request with the email and OTP to the server.
 * 4. Displays success or failure messages based on the server response.
 * 5. Handles expired token scenarios by showing a specific error and redirecting
 *    the user back to the "/forgot-password" page.
 *
 * Error Handling:
 * - If the token has expired, the user is notified with a toast, and they are
 *   redirected to the "/forgot-password" page to request a new token.
 * - General errors are handled by displaying an error message both in the UI and via
 *   toast notifications.
 *
 * Dependencies:
 * - `react-toastify` for displaying toast notifications.
 * - `next/navigation` for handling URL query parameters and routing.
 * - `verifyBorrower` from `@/lib/apiRequest` for making API requests to verify the user.
 *
 * Author: Adeleke Michael Segun
 * Date: 2024-10-14
 */

"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { verifyBorrower } from "@/lib/apiRequest";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.min.css";

const SearchParamsComponent: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [otp, setOtp] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const emailParam = searchParams.get("email");
    const otpParam = searchParams.get("otp");
    console.log("Email from URL:", emailParam); // Log email
    console.log("OTP from URL:", otpParam); // Log OTP
    setEmail(emailParam);
    setOtp(otpParam);

    if (!emailParam || !otpParam) {
      const errorMessage = "Email or OTP is missing.";
      setError(errorMessage);
      setLoading(false);
      toast.error(errorMessage);
      return;
    }

    const verify = async () => {
      try {
        const isVerified: boolean = await verifyBorrower(emailParam, otpParam);
        setLoading(false);

        if (isVerified) {
          toast.success("Email Verified Successfully!");
        } else {
          const errorMessage =
            "Verification failed. Please check your email and OTP.";
          setError(errorMessage);
          toast.error(errorMessage);
        }
      } catch (err: any) {
        setLoading(false);
        console.error("Error in verification process:", err); // Log the error

        if (err.message === "Token expired") {
          toast.error("Token expired. Please request a new one.");
          router.push("/forgot-password"); // Redirect to forgot-password page
        } else {
          const errorMessage =
            "An error occurred during verification. Please try again.";
          setError(errorMessage);
          toast.error(errorMessage); // Only display the toast
        }
      }
    };

    verify();
  }, [searchParams, router]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <ToastContainer />
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <p>Email Verified</p>
      )}
    </div>
  );
};

const PasswordRecoveryPage: React.FC = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <SearchParamsComponent />
    </Suspense>
  );
};

export default PasswordRecoveryPage;
