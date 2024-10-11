"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { postApiRequest } from "@/lib/apiRequest"; // Import the postApiRequest function
import { saveTokenToCookies } from "@/lib/cookies";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Lock, Phone } from "lucide-react";
import "react-toastify/dist/ReactToastify.css";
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
      // Call postApiRequest instead of fetch directly
      const data = await postApiRequest("/api/login/", {
        phone_number,
        password,
      });

      // Log the response data
      console.log("Response data:", data);

      // Optionally save the token to cookies if applicable
      saveTokenToCookies(data.User.access_token);
      console.log(data.User.access_token);
      console.log(data.User.access_token);

      // Show success toast
      toast.success("Login Successfully!");

      // Redirect after successful login
      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    } catch (error: any) {
      console.error("Login error:", error.message);
      toast.error(error.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid lg:grid-cols-2">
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
              Welcome back!
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Don{"'"}t have an account?{" "}
              <span className="text-red-500 dark:text-emerald-500 font-bold underline">
                <Link href="/register">Sign up</Link>
              </span>
            </p>
          </div>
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
                className="border-b-0 border-gray-300 bg-transparent"
              />
            </div>
            {errors.phone_number && (
              <p className="text-red-500">{errors.phone_number}</p>
            )}
          </div>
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
                className="border-b-0 border-gray-300 bg-transparent"
              />
              {showPassword ? (
                <EyeOff
                  size={22}
                  onClick={togglePasswordVisibility}
                  className="cursor-pointer"
                />
              ) : (
                <Eye
                  size={22}
                  onClick={togglePasswordVisibility}
                  className="cursor-pointer"
                />
              )}
            </div>
            {errors.password && (
              <p className="text-red-500">{errors.password}</p>
            )}
          </div>
          {errors.general && <p className="text-red-500">{errors.general}</p>}
          <Button
            type="submit"
            disabled={loading}
            className="w-full primary-button dark:bg-emerald-500"
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
          <p className="text-sm dark:text-gray-400">
            Forgot password?{" "}
            <Link
              href="/recover-password"
              className="text-red-500 dark:text-emerald-500 font-bold underline"
            >
              Recover password
            </Link>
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

export default LoginPage;
