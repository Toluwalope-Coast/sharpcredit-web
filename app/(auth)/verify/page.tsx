"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { verifyBorrower } from "@/lib/apiRequest";

const VerifyPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [otp, setOtp] = useState<string | null>(null);

  useEffect(() => {
    // Only run this effect on the client side
    const clientEmail = searchParams.get("email");
    const clientOtp = searchParams.get("otp");

    if (!clientEmail || !clientOtp) {
      setError("Email or OTP is missing.");
      setLoading(false);
      return;
    }

    setEmail(clientEmail);
    setOtp(clientOtp);

    const verify = async () => {
      try {
        const isVerified: boolean = await verifyBorrower(
          clientEmail,
          clientOtp
        );

        setLoading(false);

        if (isVerified) {
          router.push("/login");
        } else {
          setError("Verification failed. Please check your email and OTP.");
        }
      } catch (err) {
        setError("An error occurred during verification. Please try again.");
        setLoading(false);
      }
    };

    verify();
  }, [searchParams, router]);

  return (
    <div className="flex justify-center items-center min-h-screen">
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

export default VerifyPage;
