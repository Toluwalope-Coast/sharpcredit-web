"use client";

import React, { useState, useEffect } from "react";
import { Eye, EyeOff, Lock, Mail, Phone } from "lucide-react";
import { FaArrowCircleLeft } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/utils/modeToggler";
import { signUpSchema } from "@/lib/zodDefinition";
import { postApiRequest, sendPasswordResetLink } from "@/lib/apiRequest";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SignUpPage: React.FC = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [pending, setPending] = useState(false);
  const [countdown, setCountdown] = useState(180); // 3 minutes countdown
  const [showResend, setShowResend] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const validationResult = signUpSchema.safeParse(formData);
    if (!validationResult.success) {
      const newErrors: { [key: string]: string } = {};
      validationResult.error.errors.forEach((error) => {
        if (error.path.length > 0) {
          newErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(newErrors);
    } else {
      setErrors({});
    }
  }, [formData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    setErrors({});
    setMessage(null);

    const validationResult = signUpSchema.safeParse(formData);
    if (!validationResult.success) {
      const newErrors: { [key: string]: string } = {};
      validationResult.error.errors.forEach((error) => {
        if (error.path.length > 0) {
          newErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(newErrors);
      setPending(false);
      return;
    }

    try {
      const response = await postApiRequest("/api/signup/", {
        email: formData.email,
        phone_number: formData.phoneNumber,
        password: formData.password,
      });

      if (response.data) {
        toast.success("Signup successful, please verify your email address");
        setMessage(
          "Please check your email to complete the signup process by clicking the activation link."
        );
        setShowResend(true);
        setCountdown(180);
        // Pending is true until the countdown ends
      } else {
        const errorMessage = response.message || "An unexpected error occurred";
        setErrors({ general: errorMessage });
        setPending(false);
      }
    } catch (error: any) {
      const errorMessage =
        error instanceof Error ? error.message : "An unexpected error occurred";
      setErrors({ general: errorMessage });
      setPending(false);
    }
  };

  useEffect(() => {
    if (countdown > 0) {
      const timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else {
      setPending(false);
      setShowResend(true);
    }
  }, [countdown]);

  const handleResendActivationLink = async () => {
    try {
      await sendPasswordResetLink(formData.email);
      setCountdown(180);
      setShowResend(false);
      setPending(true);
      toast.success(
        "Activation link resent successfully. Please check your email."
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Failed to resend activation link";
      setErrors({ general: errorMessage });
    }
  };

  return (
    <main className="grid lg:grid-cols-2">
      <div
        className="hidden lg:flex flex-col pl-14 pr-24 justify-center w-full h-[100vh] gap-8"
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
          Get instant access to instant cash loans for emergency and personal
          loan within the next 24hrs. Service is available to federal and state
          civil servants under the remita payroll.
        </p>
      </div>
      <section className="h-[100vh] w-full flex justify-center items-center bg-background dark:bg-[#222222]">
        <ToastContainer />
        <div className="shadow-lg lg:shadow-none space-y-2 p-6 md:p-8 rounded-md flex flex-col justify-center m-auto min-w-[90vw] md:min-w-[35vw] h-[100vh] sm:h-[92vh] dark:bg-[#272727]">
          <Link href="/">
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
          <div className="pb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Create a New Account
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Already have an account?{" "}
              <span className="text-red-500 dark:text-emerald-500 font-bold underline">
                <Link href="/login">Login</Link>
              </span>
            </p>
          </div>
          {message && <p className="text-green-500">{message}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="text-foreground">
              <div className="border-b border-gray-300 flex items-center">
                <Mail size={22} color="#bbb" />
                <Input
                  id="email"
                  placeholder="m@example.com"
                  className="border-b-0 border-gray-300 bg-transparent"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              {errors.email && <p className="text-red-500">{errors.email}</p>}
            </div>
            {/* Phone Number */}
            <div className="text-foreground">
              <div className="border-b border-gray-300 flex items-center">
                <Phone size={22} color="#bbb" />
                <Input
                  id="phoneNumber"
                  name="phoneNumber"
                  placeholder="080xxxxxxxx"
                  className="border-b-0 bg-transparent"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                />
              </div>
              {errors.phoneNumber && (
                <p className="text-red-500">{errors.phoneNumber}</p>
              )}
            </div>

            {/* Password */}
            <div className="text-foreground">
              <div className="border-b border-gray-300 flex items-center">
                <Lock size={22} color="#bbb" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="border-b-0 border-gray-300 bg-transparent"
                  value={formData.password}
                  onChange={handleInputChange}
                />
                {showPassword ? (
                  <EyeOff
                    size={22}
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer"
                  />
                ) : (
                  <Eye
                    size={22}
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer"
                  />
                )}
              </div>
              {errors.password && (
                <p className="text-red-500">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="text-foreground">
              <div className="border-b border-gray-300 flex items-center">
                <Lock size={22} color="#bbb" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="border-b-0 border-gray-300 bg-transparent"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                />
                {showConfirmPassword ? (
                  <EyeOff
                    size={22}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="cursor-pointer"
                  />
                ) : (
                  <Eye
                    size={22}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="cursor-pointer"
                  />
                )}
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500">{errors.confirmPassword}</p>
              )}
            </div>
            {errors.general && <p className="text-red-500">{errors.general}</p>}
            <div className="relative">
              <Button
                disabled={pending && countdown > 0} // Disable during countdown
                onClick={pending ? handleResendActivationLink : undefined} // Handle click based on the state
                className="w-full primary-button dark:bg-emerald-500"
              >
                {pending
                  ? countdown > 0
                    ? `Resend Activation Link in ${Math.floor(countdown / 60)
                        .toString()
                        .padStart(2, "0")}:${(countdown % 60)
                        .toString()
                        .padStart(2, "0")}`
                    : "Resend Activation Link"
                  : "Sign Up"}
              </Button>
            </div>
          </form>

          <p className="text-[10px] fixed bottom-8 left-14 text-white pt-6 font-light">
            © 2024 Sharp Credit. All rights reserved.
          </p>

          <div className="fixed left-14 top-8">
            <ModeToggle />
          </div>
        </div>
      </section>
    </main>
  );
};

export default SignUpPage;
