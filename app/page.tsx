"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, PhoneIcon } from "lucide-react";
import { useState } from "react";
import LoadingSpinner from "@/components/reusables/loadingSpinner";
import { useRouter } from "next/navigation";

// Zod schema for form validation
const schema = z.object({
  phoneNumber: z.number().refine((val) => val.toString().length === 10, {
    message: "Phone Number must be exactly 10 digits",
  }),
});

interface FormData {
  phoneNumber: number;
}

export default function Component() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // Initialize loading state

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    setLoading(true); // Set loading state to true when submission starts
    console.log(data);
    setTimeout(() => {
      router.push("/apply-for-a-loan"); // Redirect
      setLoading(false); // Reset loading state
    }, 2000); // Simulating a delay of 2 seconds before redirecting
  };

  return (
    <main className="flex flex-col">
      {/* Loan Application Section */}
      <section
        className="container w-full md:h-[100vh] bg-white gap-10 lg:gap-10 xl:gap-24 flex flex-col md:flex-row text-center md:text-left items-center justify-center space-y-4 md:pt-16 pt-28"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0), rgb(0, 0, 0, 0.3))",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          backgroundPosition: "bottom right",
        }}
      >
        <div className="space-y-2 md:pt-20">
          <h1 className="tracking-tighter text-black text-3xl md:text-4xl lg:text-5xl/none">
            Get Instant Cash in <br />
            <span className="font-extrabold text-4xl sm:text-5xl md:text-7xl lg:text-9xl">
              24 HOURS
            </span>
          </h1>
          <p className="mx-auto max-w-[600px] text-gray-800 font-semibold md:text-[16px] sm:pb-6">
            Get instant access to instant cash loans for emergency and personal
            loan within the next 24hrs. Service is available to federal and
            state civil servants under the remita payroll.
          </p>
        </div>

        <div className="relative md:w-[300px] h-[600px] w-full">
          <Image
            src="/assets/happy-woman.jpg"
            alt="happy young woman"
            layout="fill"
            objectFit="cover"
            className="rounded-lg"
          />
          {/* Loan Application Form */}
          <form
            className="absolute bottom-0 m-auto bg-background rounded-lg shadow-lg p-6 space-y-4 w-[100%] h-[40%] flex flex-col justify-center"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Phone Number Field */}
            <div className="space-y-2 text-left">
              <Label htmlFor="phoneNumber">
                Phone Number attached to Remita
              </Label>
              <Input
                id="phoneNumber"
                placeholder="Enter your phone number attached to Remita"
                type="number"
                className="pl-0 rounded-none"
                {...register("phoneNumber", { valueAsNumber: true })} // Register the input for validation
              />

              {/* Display error message if exists */}
              {errors.phoneNumber && (
                <span className="text-red-500 text-[12px] font-bold">
                  {errors.phoneNumber.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <Button
              className="w-full bg-red-500 hover:bg-red-400 text-background dark:bg-[#68eda4] font-bold"
              type="submit"
              disabled={loading} // Disable button while loading
            >
              {loading ? <LoadingSpinner /> : "Apply Now"}{" "}
              {/* Show loading text */}
            </Button>
          </form>
        </div>
      </section>

      <section className="container w-full py-12 md:h-full md:py-28 flex justify-center items-center">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 w-full">
          <div className="space-y-4 md:w-[60vw] text-center md:text-start w-full">
            <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
              Why Choose SharpCredit?
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-[2rem] md:text-5xl pt-8 pb-4">
              Fast and Easy Loan Application Process
            </h2>
            <p className="text-gray-500 text-[14px]/relaxed dark:text-gray-400">
              SharpCredit offers a user-friendly platform that makes applying
              for a loan quick and easy. Enjoy competitive rates, flexible
              terms, and a fast approval process to get the funds you need
              promptly.
            </p>
            <p className="text-gray-500 text-[14px]/relaxed dark:text-gray-400">
              SharpCredit is here to help. Our streamlined application process
              ensures you can access the funds you need without unnecessary
              delays.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row items-center justify-center md:justify-start">
              <Link
                className="inline-flex primary-button h-10 items-center justify-center rounded-md px-8 text-sm font-medium text-gray-50 shadow transition-colors disabled:pointer-events-none disabled:opacity-50 dark:bg-[#296049] dark:hover:bg-[#296049]/70 dark:focus-visible:ring-[#296049]"
                href="#"
              >
                Learn More
              </Link>
              <Link
                className="inline-flex h-10 items-center justify-center rounded-md border border-[#FA0400] bg-white px-8 text-sm font-medium shadow-sm transition-colors hover:bg-gray-100 hover:text-[#FA0400] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FA0400] disabled:pointer-events-none disabled:opacity-50 dark:border-[#296049] dark:bg-transparent dark:hover:bg-[#296049]/90 dark:hover:text-gray-50 dark:focus-visible:ring-[#296049]"
                href="#"
              >
                Apply Now
              </Link>
            </div>
          </div>
          <Image
            alt="SharpCredit Loan Application"
            className="mx-auto overflow-hidden rounded-xl shadow-md"
            height={450}
            src="/assets/fast-easy.jpg"
            width={450}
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
                What SharpCredit Customers Say
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed dark:text-gray-400">
                Hear from real customers who have experienced the benefits of
                SharpCredit{"'"}s loan services firsthand.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <blockquote className="text-lg font-semibold leading-snug lg:text-xl lg:leading-normal xl:text-2xl">
                “I was able to get the loan I needed quickly and easily with
                SharpCredit. The process was straightforward, and the team was
                very helpful.“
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
                of the SharpCredit team. I would definitely use this service
                again.“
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

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
                Contact Us
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Get In Touch With SharpCredit
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed dark:text-gray-300">
                Have questions or need assistance? Our friendly customer support
                team is here to help. Contact us today to learn more about our
                loan products and services.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center text-center gap-6 py-12">
            <div className="flex flex-col justify-center space-y-4">
              <h3 className="text-2xl font-bold leading-snug lg:text-3xl lg:leading-normal xl:text-4xl">
                Customer Support
              </h3>
              <p className="text-sm leading-snug lg:text-md lg:leading-normal xl:text-xl text-gray-600 dark:text-gray-300">
                Our customer support team is available to answer your questions
                and assist you with your loan application. Contact us via phone,
                email, or live chat for quick and efficient service.
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center md:gap-16">
                <div className="flex items-center gap-2 pb-3">
                  <PhoneIcon
                    size={35}
                    className="text-red-500 p-2 hover:bg-emerald-500 hover:text-white hover:rounded-md cursor-pointer"
                  />
                  <p className="text-gray-800 dark:text-gray-400 text-[20px]">
                    0903-7978-735
                  </p>
                </div>
                <div className="flex items-center gap-2 pb-3">
                  <Mail
                    size={35}
                    className="text-emerald-500 p-2 hover:bg-red-500 hover:text-white hover:rounded-md cursor-pointer"
                  />
                  <p className="text-gray-800 dark:text-gray-400 text-[20px]">
                    info@sharpcreditng.com
                  </p>
                </div>
              </div>
            </div>
            {/* <div className="flex flex-col justify-center space-y-4">
              <h3 className="text-2xl font-bold leading-snug lg:text-3xl lg:leading-normal xl:text-4xl">
                Office Locations
              </h3>
              <p className="text-sm font-medium leading-snug lg:text-md lg:leading-normal xl:text-xl">
                Visit our offices to speak with our loan specialists in person.
                We have multiple locations to serve you better. Find the nearest
                SharpCredit office and schedule a consultation today.
              </p>
            </div> */}
          </div>
        </div>
      </section>
    </main>
  );
}
