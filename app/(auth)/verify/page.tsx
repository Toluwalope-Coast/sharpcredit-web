"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { verifyBorrower } from "@/lib/apiRequest";

const VerifyPageContent: React.FC = () => {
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
      return;
    }

    const verify = async () => {
      try {
        const response = await verifyBorrower(email, otp);
        console.log(response); // Log the API response
        const isVerified: boolean = response.isVerified; // Adjust this according to the actual response structure

        setLoading(false);

        if (isVerified) {
          router.push("/login");
        } else {
          setError("Verification failed. Please check your email and OTP.");
        }
      } catch (err) {
        console.error(err);
        setError("An error occurred during verification. Please try again.");
        setLoading(false);
      }
    };

    verify();
  }, [email, otp, router]);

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

const VerifyPage: React.FC = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <VerifyPageContent />
    </Suspense>
  );
};

export default VerifyPage;
