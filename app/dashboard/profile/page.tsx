"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import LoadingSpinner from "@/components/reuseables/loadingSpinner";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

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
      toast.success("Profile updated successfully!");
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
    <main className="bg-white relative w-full flex justify-start max-h-[100vh]">
      <section className="flex flex-col dark:bg-gray-900 rounded-lg py-8 w-full max-w-md md:max-w-sm md:px-8 md:w-96 sm:px-4">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="Enter your name"
              className="dark:bg-gray-900 block w-full px-6 py-3 text-black bg-white border border-gray-200 rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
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
              className="dark:bg-gray-900 block w-full px-6 py-3 text-black bg-white border border-gray-200 rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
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
              type="phone"
              placeholder="Enter your phone number"
              className="dark:bg-gray-900 block w-full px-6 py-3 text-black bg-white border border-gray-200 rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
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
            className="items-center justify-center w-full px-6 py-2.5 text-center text-white duration-200 bg-[#B91C1C] border-2 border-[#B91C1C] rounded-full inline-flex hover:bg-transparent hover:border-black hover:text-black focus:outline-none focus-visible:outline-black text-sm focus-visible:ring-black dark:bg-[#68eda4]"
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
