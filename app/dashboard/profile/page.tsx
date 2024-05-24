"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import LoadingSpinner from "@/components/reusables/loadingSpinner";
import { useRouter } from "next/navigation";

// Zod schema for form validation
const schema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  phoneNumber: z.string().refine((val) => val.length === 10, {
    message: "Phone Number must be exactly 10 digits",
  }),
});

interface FormData {
  name: string;
  email: string;
  phoneNumber: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false); // Initialize loading state
  const [initialData, setInitialData] = useState<FormData | null>(null); // State to hold initial form data

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  // Fetch user data (simulated with timeout for this example)
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const fetchedData: FormData = {
        name: "John Doe",
        email: "john.doe@example.com",
        phoneNumber: "1234567890",
      };
      setInitialData(fetchedData);
      reset(fetchedData); // Set fetched data as default values in form
      setLoading(false);
    }, 1000);
  }, [reset]);

  const onSubmit: SubmitHandler<FormData> = (data) => {
    setLoading(true);
    console.log(data);
    setTimeout(() => {
      alert("Profile updated successfully!");
      setLoading(false);
    }, 1000); // Simulate a delay for updating the profile
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <main className="flex items-center justify-start max-h-[100vh] py-2 w-full">
      <section className="container flex flex-col w-full dark:bg-gray-900 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-foreground">
          Profile Page
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="Enter your name"
              className="dark:bg-gray-900"
              {...register("name")}
            />
            {errors.name && (
              <span className="text-red-500 text-sm">
                {errors.name.message}
              </span>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="dark:bg-gray-900"
              {...register("email")}
            />
            {errors.email && (
              <span className="text-red-500 text-sm">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Phone Number Field */}
          <div className="space-y-2">
            <Label htmlFor="phoneNumber">Phone Number</Label>
            <Input
              id="phoneNumber"
              type="text"
              placeholder="Enter your phone number"
              className="dark:bg-gray-900"
              {...register("phoneNumber")}
            />
            {errors.phoneNumber && (
              <span className="text-red-500 text-sm">
                {errors.phoneNumber.message}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <Button
            className="w-full bg-red-500 hover:bg-red-400 text-background dark:bg-[#68eda4] font-bold"
            type="submit"
            disabled={loading}
          >
            {loading ? <LoadingSpinner /> : "Update Profile"}
          </Button>
        </form>
      </section>
    </main>
  );
}
