"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState, useEffect, FormEvent, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Lock, Phone } from "lucide-react";
import { ModeToggle } from "@/utils/modeToggler";
import { gotoReplace } from "@/lib/utilities";
import { useRouter } from "next/navigation";
import { saveTokenToCookies } from "@/views/cookies";
import { postApiRequest } from "@/lib/actions";
import { LoginFormSchema } from "@/lib/zodDefinition";

const LoginPage: React.FC = () => {
  // State variables to manage form data and loading status
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const router = useRouter();

  // Toggle the visibility of the password input field
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true); // Set loading to true when login process starts

    // Validate the entire form before submission
    const validationResult = LoginFormSchema.safeParse({ phone, password });
    if (!validationResult.success) {
      const newErrors: { [key: string]: string } = {};
      validationResult.error.errors.forEach((error) => {
        if (error.path.length > 0) {
          newErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      // Make the API request for login
      const response = await postApiRequest<{ access: string }>(
        `${process.env.NEXT_PUBLIC_API_URL}/api/login`,
        false,
        { phone, password }
      );

      // Save the token to cookies if the response is successful
      if (saveTokenToCookies("Token", response.data.access)) {
        gotoReplace("/dashboard", router); // Navigate to the dashboard
      } else {
        console.error("Token could not be saved");
      }
    } catch (error) {
      // Handle any errors during the API request
      if (error instanceof Error) {
        setErrors({ general: error.message });
      } else {
        setErrors({ general: "An unexpected error occurred" });
      }
    } finally {
      setLoading(false); // Set loading to false when login process ends
    }
  };
  return (
    <section className="w-full h-[100vh] flex items-center justify-center bg-background dark:bg-[#222222] overflow-hidden">
      <form
        onSubmit={handleLogin}
        className="space-y-4 shadow-xl mx-auto min-w-[90vw] md:min-w-[35vw] p-10 rounded-md dark:bg-[#272727]"
      >
        <Link href={"/"}>
          <div className="flex items-center justify-center p-4 rounded-md text-white font-bold text-2xl gap-2 bg-gradient-to-r from-orange-300 from-10% via-orange-400 via-20% to-red-600 to-90% dark:from-indigo-500 dark:from-10% dark:via-sky-500 dark:via-30% dark:to-emerald-500 dark:to-90%">
            <Image
              src="/assets/sharp_credit.webp"
              alt="sharp credit brand logo"
              height={50}
              width={50}
            />
            <p>Sharp Credit</p>
          </div>
        </Link>
        <div className="space-y-2 text-center">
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
        <div className="space-y-2 dark:text-foreground">
          <Label htmlFor="phone">Phone Number</Label>
          <div className="border-b border-gray-300 flex items-center gap-2">
            <Phone size={22} color="#bbb" />
            <Input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              required
              type="tel"
              className="border-b-0 bg-transparent"
            />
          </div>
          {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone}</p>
          )}
        </div>
        <div className="space-y-2 dark:text-foreground">
          <Label htmlFor="password">Password</Label>
          <div className="border-b border-gray-300 flex items-center gap-2">
            <Lock size={22} color="#bbb" />
            <Input
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="border-b-0 bg-transparent"
            />
            {showPassword ? (
              <EyeOff size={22} onClick={togglePasswordVisibility} />
            ) : (
              <Eye size={22} onClick={togglePasswordVisibility} />
            )}
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}
        </div>

        <Button
          className="w-full primary-button dark:bg-emerald-500 hover:dark:bg-emerald-300 font-bold"
          type="submit"
          disabled={loading}
        >
          {loading ? "Loading..." : "Login"}
        </Button>
        {errors.general && (
          <p className="text-sm text-center text-red-500">{errors.general}</p>
        )}
        <p className="text-sm text-center dark:text-gray-400">
          Forgot password?{" "}
          <Link
            href="#"
            className="text-red-500 dark:text-emerald-500 font-bold underline"
          >
            Recover
          </Link>
        </p>
        <p className="text-[10px] text-center pt-6 text-foreground">
          © 2024 Sharp Credit. All rights reserved.
        </p>
      </form>
      <div className="fixed right-8 top-8">
        <ModeToggle />
      </div>
    </section>
  );
};

export default LoginPage;
