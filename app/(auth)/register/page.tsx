"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignupFormSchema } from "@/lib/zodDefinition";
import { Eye, EyeOff, Lock, Mail, Phone, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const SignUpPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(SignupFormSchema),
  });

  const onSubmit: SubmitHandler<Record<string, any>> = async (data) => {
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        console.log("Success:", result.message);
      } else {
        console.error("Errors:", result.errors || result.message);
      }
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  return (
    <section className="h-[100vh] w-full flex justify-center items-center bg-background dark:bg-[#222222]">
      <form
        className="shadow-lg space-y-2 p-6 md:p-8 rounded-md flex flex-col justify-center m-auto min-w-[35vw] h-[100vh] sm:h-[92vh] dark:bg-[#272727]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Link href="/">
          <div className="flex items-center justify-center p-4 rounded-md text-white font-bold text-2xl gap-2 bg-gradient-to-r from-orange-300 via-orange-400 to-red-600 dark:from-indigo-500 dark:via-sky-500 dark:to-emerald-500">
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
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* First Name */}
            <div className="text-foreground">
              <Label htmlFor="first-name" className="text-[13px] font-bold">
                First Name
              </Label>
              <div className="border-b border-gray-300 flex items-center">
                <User size={22} color="#bbb" />
                <Input
                  id="first-name"
                  placeholder="First Name"
                  className="border-b-0 border-gray-300 bg-transparent"
                  {...register("firstName")}
                />
                {errors?.firstName && <p>{String(errors.firstName.message)}</p>}
              </div>
            </div>

            {/* Last Name */}
            <div className="text-foreground">
              <Label htmlFor="last-name" className="text-[13px] font-bold">
                Last Name
              </Label>
              <div className="border-b border-gray-300 flex items-center">
                <User size={22} color="#bbb" />
                <Input
                  id="last-name"
                  placeholder="Last Name"
                  className="border-b-0 bg-transparent"
                  {...register("lastName")}
                />
                {errors.lastName && <p>{String(errors.lastName.message)}</p>}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 items-center gap-4">
            {/* Email */}
            <div className="text-foreground">
              <Label htmlFor="email" className="text-[13px] font-bold">
                Email
              </Label>
              <div className="border-b border-gray-300 flex items-center">
                <Mail size={22} color="#bbb" />
                <Input
                  id="email"
                  placeholder="m@example.com"
                  className="border-b-0 border-gray-300 bg-transparent"
                  type="email"
                  {...register("email")}
                />
                {errors.email && <p>{String(errors.email.message)}</p>}
              </div>
            </div>
            {/* Phone Number */}
            <div className="text-foreground">
              <Label htmlFor="phone" className="text-[13px] font-bold">
                Phone Number
              </Label>
              <div className="border-b border-gray-300 flex items-center">
                <Phone size={22} color="#bbb" />
                <Input
                  id="phone"
                  placeholder="080xxxxxxxx"
                  className="border-b-0 bg-transparent"
                  type="tel"
                  {...register("phoneNumber", { valueAsNumber: true })}
                />
                {errors.phoneNumber && (
                  <p>{String(errors.phoneNumber.message)}</p>
                )}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 pb-4">
            {/* Password */}
            <div className="text-foreground">
              <Label htmlFor="password" className="text-[13px] font-bold">
                Password
              </Label>
              <div className="border-b border-gray-300 flex items-center">
                <Lock size={22} color="#bbb" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="border-b-0 border-gray-300 bg-transparent"
                  {...register("password")}
                />
                {showPassword ? (
                  <EyeOff
                    size={22}
                    onClick={() => setShowPassword(!showPassword)}
                  />
                ) : (
                  <Eye
                    size={22}
                    onClick={() => setShowPassword(!showPassword)}
                  />
                )}
              </div>
              {errors.password && (
                <div>
                  <p>Password must:</p>
                  <ul>
                    {String(errors.password.message)
                      .split("\n")
                      .map((error, index) => (
                        <li key={index}>- {error}</li>
                      ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="text-foreground">
              <Label
                htmlFor="confirm-password"
                className="text-[13px] font-bold"
              >
                Confirm Password
              </Label>
              <div className="border-b border-gray-300 flex items-center">
                <Lock size={22} color="#bbb" />
                <Input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="border-b-0 border-gray-300 bg-transparent"
                  {...register("confirmPassword")}
                />
                {showConfirmPassword ? (
                  <EyeOff
                    size={22}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  />
                ) : (
                  <Eye
                    size={22}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  />
                )}
              </div>
              {errors.confirmPassword && (
                <div>
                  <p>Password must:</p>
                  <ul>
                    {String(errors.confirmPassword.message)
                      .split("\n")
                      .map((error, index) => (
                        <li key={index}>- {error}</li>
                      ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <Button type="submit" className="w-full">
            Sign Up
          </Button>
        </div>
      </form>
    </section>
  );
};

export default SignUpPage;
