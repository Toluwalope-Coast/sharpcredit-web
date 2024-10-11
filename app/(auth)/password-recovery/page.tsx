"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { verifyBorrower } from "@/lib/apiRequest";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SearchParamsComponent: React.FC = () => {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState<string | null>(null);
  const [otp, setOtp] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const emailParam = searchParams.get("email");
    const otpParam = searchParams.get("otp");
    setEmail(emailParam);
    setOtp(otpParam);

    if (!emailParam || !otpParam) {
      setError("Email or OTP is missing.");
      setLoading(false);
      toast.error("Email or OTP is missing.");
      return;
    }

    const verify = async () => {
      try {
        const isVerified: boolean = await verifyBorrower(emailParam, otpParam);
        setLoading(false);

        if (isVerified) {
          toast.success("Email Verified Successfully!");
        } else {
          setError("Verification failed. Please check your email and OTP.");
          toast.error("Verification failed. Please check your email and OTP.");
        }
      } catch (err) {
        setError("An error occurred during verification. Please try again.");
        toast.error("An error occurred during verification. Please try again.");
        setLoading(false);
      }
    };

    verify();
  }, [searchParams]);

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
