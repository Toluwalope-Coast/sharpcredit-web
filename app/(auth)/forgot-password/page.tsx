"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import { postApiRequest } from "@/lib/apiRequest";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { ModeToggle } from "@/utils/modeToggler";
import { FaArrowCircleLeft } from "react-icons/fa";
import "react-toastify/ReactToastify.min.css";

interface LoginFormErrors {
  email?: string;
  general?: string;
}

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [emailSent, setEmailSent] = useState<boolean>(false);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const router = useRouter();

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await postApiRequest("/borrowers/forgot-password/", {
        email,
      });
      console.log("Response data:", data);
      toast.success("Password recovery email sent successfully!");
      setEmailSent(true); // Set emailSent to true when email is sent successfully
    } catch (error: any) {
      console.error("Login error:", error.message);
      toast.error(error.message || "Failed to send password recovery email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid lg:grid-cols-2">
      <ToastContainer />
      {/* Left section */}
      <section
        className="hidden lg:flex flex-col pl-14 pr-20 justify-center w-full h-[100vh] gap-8"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0), rgba(0,0,0,0.3)), url('/assets/coins.jpg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "bottom right",
        }}
      >
        <Link href="/" className="flex gap-2 items-center text-white">
          <FaArrowCircleLeft /> <p>Go to Home</p>
        </Link>
        <div className="flex items-center gap-1">
          <Image
            src="/assets/sharp_credit.webp"
            alt="sharp credit brand logo"
            height={60}
            width={60}
          />
          <h1 className="text-white font-semibold pr-20 text-[2.7rem]">
            SharpCredit
          </h1>
        </div>
        <p className="text-white text-[1rem] font-extralight text-justify w-[33vw]">
          Get instant access to cash loans for emergencies and personal needs
          within the next 24hrs. Available to federal and state civil servants
          under the remita payroll.
        </p>
      </section>

      {/* Right section */}
      <section className="w-full h-[100vh] flex items-center justify-center bg-background dark:bg-[#222222] overflow-hidden">
        <form
          onSubmit={handleLogin}
          className="space-y-4 shadow-xl lg:shadow-none mx-auto min-w-[90vw] md:min-w-[35vw] p-10 rounded-md dark:bg-[#272727]"
          aria-label="login-form"
        >
          <Link href="/" aria-label="homepage">
            <div className="flex lg:hidden items-center justify-center p-4 rounded-md text-white font-bold text-2xl gap-2 bg-gradient-to-r from-orange-300 via-orange-400 to-red-600 dark:from-indigo-500 dark:via-sky-500 dark:to-emerald-500">
              <Image
                src="/assets/sharp_credit.webp"
                alt="sharp credit brand logo"
                height={50}
                width={50}
              />
              <p>Sharp Credit</p>
            </div>
          </Link>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold dark:text-foreground">
              Forgot Your Password!
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Enter your email to reset your password.
            </p>
          </div>

          {emailSent ? (
            <p className="text-green-500 text-center text-lg">
              A password recovery email has been sent to your email. Please
              check your inbox folder.
            </p>
          ) : (
            <div>
              <div className="dark:text-foreground pt-7">
                <div className="border-b border-gray-300 flex items-center gap-2">
                  <Mail size={22} color="#bbb" />
                  <Input
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    type="email"
                    className="border-b-0 border-gray-300 bg-transparent"
                  />
                </div>
                {errors.email && <p className="text-red-500">{errors.email}</p>}
              </div>

              {errors.general && (
                <p className="text-red-500">{errors.general}</p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full primary-button dark:bg-emerald-500"
              >
                {loading ? (
                  <span className="flex items-center">
                    Sending to your email{" "}
                    <span className="mx-2 w-4 h-4 border-2 border-t-2 border-white rounded-full spin"></span>
                  </span>
                ) : (
                  "Reset Password"
                )}
              </Button>
            </div>
          )}

          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Remember your password?{" "}
            <span className="text-red-500 dark:text-emerald-500 font-bold underline">
              <Link href="/login">Login</Link>
            </span>
          </p>
        </form>

        <p className="text-[10px] fixed bottom-8 left-14 text-white pt-6 font-light">
          © 2024 Sharp Credit. All rights reserved.
        </p>
        <div className="fixed left-14 top-8">
          <ModeToggle />
        </div>
      </section>
    </main>
  );
};

export default ForgotPasswordPage;
