"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { verifyBorrower } from "@/lib/actions";

const VerifyPage: React.FC = () => {
  const router = useRouter();
  const { email, otp } = router.query;
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!email || !otp) {
      setError("Email or OTP is missing.");
      setLoading(false);
      return;
    }

    const verify = async () => {
      const isVerified: boolean = await verifyBorrower(
        email as string,
        otp as string
      );

      setLoading(false);

      if (isVerified) {
        router.push("/login");
      } else {
        setError("Verification failed. Please check your email and OTP.");
      }
    };

    verify();
  }, [email, otp, router]);

  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <p>Verification in progress...</p>
      )}
    </div>
  );
};

export default VerifyPage;
