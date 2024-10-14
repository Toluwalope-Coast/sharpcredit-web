"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import { postApiRequest } from "@/lib/apiRequest"; // Import the postApiRequest function
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Lock } from "lucide-react";
import "react-toastify/ReactToastify.min.css";
import { ModeToggle } from "@/utils/modeToggler";
import { FaArrowCircleLeft } from "react-icons/fa";
import { TbEyeClosed } from "react-icons/tb";

interface LoginFormErrors {
  newPassword?: string;
  confirmPassword?: string;
  general?: string;
}

const CreateNewPasswordPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const router = useRouter();

  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () =>
    setShowConfirmPassword(!showConfirmPassword);

  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[$/@%#!&?\\]).+$/;

  const validateForm = () => {
    const newErrors: LoginFormErrors = {};

    if (!passwordRegex.test(newPassword)) {
      newErrors.newPassword =
        "Password must start with a capital letter, include a number, and a symbol (e.g., $, /, , @, %, #, !, &, ?).";
    }

    if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNewPassword = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      // Retrieve the token from localStorage
      const token = localStorage.getItem("resetPasswordToken");

      if (!token) {
        throw new Error("Token not found. Please verify OTP again.");
      }

      const data = await postApiRequest("/api/create-new-password/", {
        newPassword,
        token, // Pass the token stored in localStorage
      });

      toast.success("Password created successfully!");

      // Clear token after password is successfully created
      localStorage.removeItem("resetPasswordToken");

      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    } catch (error: any) {
      console.error("Error creating password:", error.message);
      toast.error(error.message || "Failed to create new password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex">
      <ToastContainer />
      <div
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
          Get instant access to instant cash loans for emergency and personal
          loans within the next 24hrs. Service is available to federal and state
          civil servants under the remita payroll.
        </p>
      </div>
      <section className="w-full h-[100vh] flex items-center justify-center bg-background dark:bg-[#222222] overflow-hidden">
        <form
          onSubmit={handleNewPassword}
          className="space-y-4 shadow-xl lg:shadow-none mx-auto min-w-[90vw] md:min-w-[35vw] p-10 rounded-md dark:bg-[#272727]"
          aria-label="create-new-password-form"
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
              Create New Password
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Set your new password below.
            </p>
          </div>

          <div className="dark:text-foreground">
            <div className="border-b border-gray-300 flex items-center gap-2">
              <Lock size={22} color="#bbb" />
              <Input
                id="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New Password"
                required
                type={showPassword ? "text" : "password"}
                className="border-b-0 border-gray-300 bg-transparent"
              />
              {showPassword ? (
                <Eye
                  size={22}
                  onClick={togglePasswordVisibility}
                  className="cursor-pointer"
                />
              ) : (
                <TbEyeClosed
                  size={22}
                  onClick={togglePasswordVisibility}
                  className="cursor-pointer"
                />
              )}
            </div>
            {errors.newPassword && (
              <p className="text-red-500">{errors.newPassword}</p>
            )}
          </div>

          <div className="dark:text-foreground">
            <div className="border-b border-gray-300 flex items-center gap-2">
              <Lock size={22} color="#bbb" />
              <Input
                id="confirm-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm New Password"
                required
                type={showPassword ? "text" : "password"}
                className="border-b-0 border-gray-300 bg-transparent"
              />
              {showConfirmPassword ? (
                <Eye
                  size={22}
                  onClick={toggleConfirmPasswordVisibility}
                  className="cursor-pointer"
                />
              ) : (
                <TbEyeClosed
                  size={22}
                  onClick={toggleConfirmPasswordVisibility}
                  className="cursor-pointer"
                />
              )}
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500">{errors.confirmPassword}</p>
            )}
          </div>

          {errors.general && <p className="text-red-500">{errors.general}</p>}
          <Button
            type="submit"
            disabled={loading}
            className="w-full primary-button dark:bg-emerald-500"
          >
            {loading ? (
              <span className="flex items-center">
                Creating New Password...{" "}
                <span className="spin mx-2 w-4 h-4 border-2 border-t-2 border-white rounded-full"></span>
              </span>
            ) : (
              "Create new password"
            )}
          </Button>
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

export default CreateNewPasswordPage;
