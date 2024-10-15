"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import { postApiRequest } from "@/lib/apiRequest";
import { saveTokenToCookies } from "@/lib/cookies";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Lock, Phone } from "lucide-react";
import "react-toastify/dist/ReactToastify.min.css";
import { ModeToggle } from "@/utils/modeToggler";
import { FaArrowCircleLeft } from "react-icons/fa";

interface LoginFormErrors {
  phone_number?: string;
  password?: string;
  general?: string;
}

const LoginPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [phone_number, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const router = useRouter();

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Make API request to login the user
      const data = await postApiRequest("/api/login/", {
        phone_number,
        password,
      });

      // Ensure the data and token are valid
      if (data && data.User && data.User.access_token) {
        const token = data.User.access_token;

        // Save the token to cookies or localStorage
        saveTokenToCookies(token);

        // Set a flag in localStorage to indicate the user is logged in
        localStorage.setItem("isLoggedIn", "true");

        // Show success toast and redirect to the dashboard after login
        toast.success("Login Successful!");

        setTimeout(() => {
          router.push("/dashboard"); // Navigate to the dashboard
        }, 500);
      } else {
        throw new Error("Invalid login response");
      }
    } catch (error: any) {
      let errorMessage = "Failed to login"; // Default error message

      // Check if error response contains a message
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message; // Fallback to generic error message
      }

      // Set error message for the user
      setErrors({ general: errorMessage });

      // Show error toast with the parsed message
      toast.error(errorMessage);
    } finally {
      setLoading(false); // Stop loading spinner
    }
  };

  return (
    <main className="flex">
      <ToastContainer />
      {/* Left Section */}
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

      {/* Login Form Section */}
      <section className="w-full h-[100vh] flex items-center justify-center bg-background dark:bg-[#222222] overflow-hidden">
        <form
          onSubmit={handleLogin}
          className="space-y-4 shadow-xl lg:shadow-none mx-auto min-w-[90vw] md:min-w-[35vw] p-10 rounded-md dark:bg-[#272727]"
          aria-label="login-form"
        >
          {/* Mobile Logo */}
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

          {/* Welcome Text */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold dark:text-foreground">
              Welcome back!
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Don{"'"}t have an account?{" "}
              <span className="text-red-500 dark:text-emerald-500 font-bold underline">
                <Link href="/register">Sign up</Link>
              </span>
            </p>
          </div>

          {/* Phone Number Input */}
          <div className="dark:text-foreground pt-7">
            <div className="border-b border-gray-300 flex items-center gap-2">
              <Phone size={22} color="#bbb" />
              <Input
                id="phone_number"
                value={phone_number}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Phone number"
                required
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                aria-label="phone number"
                className="border-b-0 border-gray-300 bg-transparent"
              />
            </div>
            {errors.phone_number && (
              <p className="text-red-500">{errors.phone_number}</p>
            )}
          </div>

          {/* Password Input */}
          <div className="dark:text-foreground">
            <div className="border-b border-gray-300 flex items-center gap-2">
              <Lock size={22} color="#bbb" />
              <Input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                aria-label="password"
                className="border-b-0 border-gray-300 bg-transparent"
              />
              {showPassword ? (
                <EyeOff
                  size={22}
                  onClick={togglePasswordVisibility}
                  className="cursor-pointer"
                  aria-label="hide password"
                />
              ) : (
                <Eye
                  size={22}
                  onClick={togglePasswordVisibility}
                  className="cursor-pointer"
                  aria-label="show password"
                />
              )}
            </div>
            {errors.password && (
              <p className="text-red-500">{errors.password}</p>
            )}
          </div>

          {/* General Error */}
          {errors.general && <p className="text-red-500">{errors.general}</p>}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full primary-button dark:bg-emerald-500"
          >
            {loading ? (
              <span className="flex items-center">
                Logging in{" "}
                <span className="spin mx-2 w-4 h-4 border-2 border-t-2 border-white rounded-full"></span>
              </span>
            ) : (
              "Login"
            )}
          </Button>

          {/* Forgot Password Link */}
          <p className="text-sm dark:text-gray-400">
            Forgot password?{" "}
            <Link
              href="/forgot-password"
              className="text-red-500 dark:text-emerald-500 font-bold underline"
            >
              Recover password
            </Link>
          </p>
        </form>

        {/* Footer */}
        <p className="text-[10px] fixed bottom-8 left-14 text-white pt-6 font-light">
          © 2024 Sharp Credit. All rights reserved.
        </p>

        {/* Mode Toggle */}
        <div className="fixed left-14 top-8">
          <ModeToggle />
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
