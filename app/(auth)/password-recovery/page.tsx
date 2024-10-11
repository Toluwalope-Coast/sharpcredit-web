"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { verifyBorrower } from "@/lib/apiRequest";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PasswordRecoveryPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const email = searchParams.get("email");
  const otp = searchParams.get("otp");

  useEffect(() => {
    if (!email || !otp) {
      setError("Email or OTP is missing.");
      setLoading(false);
      toast.error("Email or OTP is missing.");
      return;
    }

    const verify = async () => {
      try {
        const isVerified: boolean = await verifyBorrower(email, otp);

        setLoading(false);

        if (isVerified) {
          toast.success("Email Verified Successfully!");
          router.push("/login");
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
  }, [email, otp, router]);

  return (
    <Suspense>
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
    </Suspense>
  );
};

export default PasswordRecoveryPage;
