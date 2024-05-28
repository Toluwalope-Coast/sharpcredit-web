"use client";

import React, { useState, useEffect } from "react";
import { Eye, EyeOff, Lock, Mail, Phone, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/utils/modeToggler";
import { z } from "zod";
import { signUpSchema } from "@/lib/zodDefinition";

const SignUpPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [pending, setPending] = useState(false);

  // useEffect to validate form data whenever it changes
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

    // Validate the entire form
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
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        const data = await response.json();
        // Save the token to cookies/local storage as per your requirements
        console.log("Token:", data.token);
      } else {
        const errorData = await response.json();
        if (errorData.errors) {
          const newErrors: { [key: string]: string } = {};
          errorData.errors.forEach((error: any) => {
            newErrors[error.path[0]] = error.message;
          });
          setErrors(newErrors);
        } else {
          setErrors({ general: "An unexpected error occurred" });
        }
      }
    } catch (error) {
      console.error("Signup error:", error);
      setErrors({ general: "An unexpected error occurred" });
    } finally {
      setPending(false);
    }
  };

  return (
    <section className="h-[100vh] w-full flex justify-center items-center bg-background dark:bg-[#222222]">
      <form
        onSubmit={handleSubmit}
        className="shadow-lg space-y-2 p-6 md:p-8 rounded-md flex flex-col justify-center m-auto min-w-[90vw] md:min-w-[35vw] h-[100vh] sm:h-[92vh] dark:bg-[#272727]"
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
              <Label htmlFor="firstName" className="text-[13px] font-bold">
                First Name
              </Label>
              <div className="border-b border-gray-300 flex items-center">
                <User size={22} color="#bbb" />
                <Input
                  id="firstName"
                  placeholder="First Name"
                  className="border-b-0 border-gray-300 bg-transparent"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
              </div>
              {errors.firstName && (
                <p className="text-red-500">{errors.firstName}</p>
              )}
            </div>

            {/* Last Name */}
            <div className="text-foreground">
              <Label htmlFor="lastName" className="text-[13px] font-bold">
                Last Name
              </Label>
              <div className="border-b border-gray-300 flex items-center">
                <User size={22} color="#bbb" />
                <Input
                  id="lastName"
                  placeholder="Last Name"
                  className="border-b-0 bg-transparent"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>
              {errors.lastName && (
                <p className="text-red-500">{errors.lastName}</p>
              )}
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
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              {errors.email && <p className="text-red-500">{errors.email}</p>}
            </div>
            {/* Phone Number */}
            <div className="text-foreground">
              <Label htmlFor="phoneNumber" className="text-[13px] font-bold">
                Phone Number
              </Label>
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
                  value={formData.password}
                  onChange={handleInputChange}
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
                <p className="text-red-500">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="text-foreground">
              <Label
                htmlFor="confirmPassword"
                className="text-[13px] font-bold"
              >
                Confirm Password
              </Label>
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
                  />
                ) : (
                  <Eye
                    size={22}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  />
                )}
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          <Button
            aria-disabled={pending}
            type="submit"
            className="w-full primary-button dark:bg-emerald-500 hover:dark:bg-emerald-300"
          >
            {pending ? "Submitting..." : "Sign up"}
          </Button>
          {errors.general && <p className="text-red-500">{errors.general}</p>}
        </div>
        <Link href="#">
          <p className="text-[12px]">
            By signing up you agree to our{" "}
            <span className="text-red-500 dark:text-emerald-500 font-bold underline">
              terms and condition.
            </span>
          </p>
        </Link>
      </form>
      <div className="fixed right-8 top-8">
        <ModeToggle />
      </div>
    </section>
  );
};

export default SignUpPage;
