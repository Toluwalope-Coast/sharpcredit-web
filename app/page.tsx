"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { z } from "zod";
import { url } from "inspector";

// Zod schema for form validation
const schema = z.object({
  phone: z.number().min(11, "Phone Number is required"),
  accountNumber: z.number().min(11, "Phone Number is required"),
  bankCode: z.enum(["personal", "business", "education", "other"]),
  amount: z.number().min(0),
});

export default function Component() {
  // State to store form data
  const [formData, setFormData] = useState({
    phone: "",
    accountNumber: "",
    bankCode: "",
    amount: "",
  });

  // State to store form validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Function to handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Function to handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      schema.parse(formData); // Validate the form data against the schema
      // If validation passes, handle form submission
      // Reset errors
      setErrors({});
    } catch (error) {
      // If validation fails, set errors
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path) fieldErrors[err.path[0]] = err.message;
        });
        setErrors(fieldErrors);
      }
    }
  };

  return (
    <main className="flex flex-col">
      {/* Loan Application Section */}
      <section
        className="container bg-[#ffe9e9] dark:bg-[#eafff6] w-full h-[100vh] grid sm:grid-cols-2 sm:gap-12 md:gap-32 items-center justify-between space-y-4 md:pt-16"
        style={{
          backgroundImage: 'url("/assets/heroimg1.jpg")',
          backgroundRepeat: "no-repeat",
          backgroundSize: "680px",
          backgroundPosition: "bottom right",
        }}
      >
        <div className="space-y-2 pt-12">
          <h1 className="text-3xl tracking-tighter text-black sm:text-4xl md:text-5xl lg:text-5xl/none">
            Get Instant Cash in <br />
            <span className="font-extrabold lg:text-8xl">24 HOURS</span>
          </h1>
          <p className="mx-auto max-w-[600px] text-gray-600 md:text-[16px] sm:pt-6">
            Get instant access to instant cash loans for emergency and personal
            loan within the next 24hrs. Service is available to federal and
            state civil servants under the remita payroll.
          </p>
        </div>
        {/* Loan Application Form */}
        <form
          className="bg-background rounded-lg shadow-lg p-6 space-y-4 lg:w-[32vw]"
          onSubmit={handleSubmit}
        >
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name">Phone Number</Label>
            <Input
              id="phone"
              name="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
            />
            {/* Display error message if exists */}
            {errors.name && <span className="text-red-500">{errors.name}</span>}
          </div>
          {/* Loan Amount Field */}
          <div className="space-y-2">
            <Label htmlFor="amount">Loan Amount</Label>
            <Input
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter loan amount"
              type="number"
            />
            {/* Display error message if exists */}
            {errors.amount && (
              <span className="text-red-500">{errors.amount}</span>
            )}
          </div>

          {/* Bank Code Field */}
          <div className="space-y-2">
            <Label htmlFor="amount">Bank Code</Label>
            <Input
              id="number"
              name="bankCode"
              value={formData.bankCode}
              onChange={handleChange}
              placeholder="Enter your bank code"
              type="number"
            />
            {/* Display error message if exists */}
            {errors.bankCode && (
              <span className="text-red-500">{errors.bankCode}</span>
            )}
          </div>

          {/* Submit Button */}
          <Button
            className="w-full bg-red-500 hover:bg-red-400 text-background dark:bg-[#68eda4] font-bold"
            type="submit"
          >
            Apply Now
          </Button>
        </form>
      </section>

      <section className="container w-full h-[100vh] flex justify-center item-center">
        <div className="flex items-center justify-between w-full">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
              Why Choose Us?
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Streamlined Loan Application Process
            </h2>
            <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
              Our user-friendly platform makes it easy to apply for a loan in
              just a few minutes. We offer competitive rates, flexible terms,
              and a fast approval process to get you the funds you need quickly.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link
                className="inline-flex primary-button h-10 items-center justify-center rounded-md px-8 text-sm font-medium text-gray-50 shadow transition-colors disabled:pointer-events-none disabled:opacity-50 dark:bg-[#296049] dark:hover:bg-[#296049]/90 dark:focus-visible:ring-[#296049]"
                href="#"
              >
                Learn More
              </Link>
              <Link
                className="inline-flex h-10 items-center justify-center rounded-md border border-[#FA0400] bg-white px-8 text-sm font-medium shadow-sm transition-colors hover:bg-gray-100 hover:text-[#FA0400] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FA0400] disabled:pointer-events-none disabled:opacity-50 dark:border-[#296049] dark:bg-gray-950 dark:hover:bg-[#296049]/90 dark:hover:text-gray-50 dark:focus-visible:ring-[#296049]"
                href="#"
              >
                Apply Now
              </Link>
            </div>
          </div>
          <Image
            alt="Loan Application"
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
            height="310"
            src="/placeholder.svg"
            width="550"
          />
        </div>
      </section>
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
                Testimonials
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                What Our Customers Say
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                Hear from real people who have used our loan services and
                experienced the benefits firsthand.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <blockquote className="text-lg font-semibold leading-snug lg:text-xl lg:leading-normal xl:text-2xl">
                “I was able to get the loan I needed quickly and easily. The
                process was straightforward, and the team was very helpful.“
              </blockquote>
              <div>
                <div className="font-semibold">Sarah Johnson</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Small Business Owner
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <blockquote className="text-lg font-semibold leading-snug lg:text-xl lg:leading-normal xl:text-2xl">
                “I was impressed by the quick turnaround and the professionalism
                of the team. I would definitely use this service again.“
              </blockquote>
              <div>
                <div className="font-semibold">Michael Lee</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Homeowner
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
