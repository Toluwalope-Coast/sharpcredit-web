"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Lock, Phone } from "lucide-react";
import { ModeToggle } from "@/utils/modeToggler";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <section className="w-full h-[100vh] flex items-center justify-center bg-background dark:bg-[#222222] overflow-hidden">
      <form className="space-y-4 shadow-xl mx-auto min-w-[90vw] md:min-w-[35vw] p-10 rounded-md dark:bg-[#272727]">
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
              placeholder="Phone number"
              required
              type="tel"
              className="border-b-0 bg-transparent"
            />
          </div>
        </div>
        <div className="space-y-2 dark:text-foreground">
          <Label htmlFor="password">Password</Label>
          <div className="border-b border-gray-300 flex items-center gap-2">
            <Lock size={22} color="#bbb" />
            <Input
              id="password"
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
        </div>

        <Button
          className="w-full primary-button dark:bg-emerald-500 hover:dark:bg-emerald-300 font-bold"
          type="submit"
        >
          Login
        </Button>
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
