"use client";

import React, { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { LoginFormSchema } from "@/lib/zodDefinition";
import { toast } from "react-toastify";
import { postApiRequest } from "@/lib/apiRequest";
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

    // Validate the form data
    const validationResult = LoginFormSchema.safeParse({
      phone_number,
      password,
    });

    if (!validationResult.success) {
      // Set validation errors
      const formErrors: LoginFormErrors = {};
      validationResult.error.errors.forEach((error) => {
        formErrors[error.path[0] as keyof LoginFormErrors] = error.message;
      });
      setErrors(formErrors);
      setLoading(false);
      return;
    }

    try {
      // Make the API request to log in
      const response = await postApiRequest("/auth/login", {
        phone_number,
        password,
      });

      // Save the token to cookies
      const tokenSaved = saveTokenToCookies(response.token);
      if (!tokenSaved)
        throw new Error("Failed to save the authentication token.");

      // Redirect to the dashboard or another page after successful login
      router.push("/dashboard");
    } catch (error: any) {
      setErrors({ general: error.message });
      toast.error(error.message);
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
          loan within the next 24hrs. Service is available to federal and state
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
                className="border-b-0 bg-transparent"
              />
            </div>
            {errors.phone_number && (
              <p className="text-red-500 text-sm">{errors.phone_number}</p>
            )}
          </div>
          <div className="dark:text-foreground pb-3">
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
          <p className="text-sm dark:text-gray-400">
            Forgot password?{" "}
            <Link
              href="#"
              className="text-red-500 dark:text-emerald-500 font-bold underline"
            >
              Recover
            </Link>
          </p>
          <p className="text-[10px] fixed bottom-8 left-14 text-white pt-6 font-light">
            © 2024 Sharp Credit. All rights reserved.
          </p>
        </form>
        <div className="fixed left-14 top-8">
          <ModeToggle />
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
