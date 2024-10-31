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
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";
import { getSingleApiRequest, postApiRequest } from "@/lib/apiRequest";
import { ToastContainer, toast } from "react-toastify";
import Modal from "@/components/TermsOfServiceModal";
import { deleteTokenFromCookies, saveTokenToCookies } from "@/lib/cookies";

// Zod schema for form validation
const schema = z.object({
  phone_number: z
    .string()
    .min(11, "Phone Number must be exactly 11 digits")
    .max(11, "Phone Number must be exactly 11 digits"),
});

interface FormData {
  phone_number: string;
}

export default function Component() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // Initialize loading state
  const [showModal, setShowModal] = useState(false); // Modal visibility state
  const [outstandingAmountModal, setOutstandingAmountModal] = useState(false);
  const [outstandingRepaymentAmount, setOutstandingRepaymentAmount] =
    useState(0);
  const [outstandingMessage, setOutstandingMessage] = useState("");

  useEffect(() => {
    AOS.init({
      offset: 50, // offset (in px) from the original trigger point
      delay: 0, // values from 0 to 3000, with step 50ms
      duration: 500, // values from 0 to 3000, with step 50ms
      easing: "ease", // default easing for AOS animations
      once: true, // whether animation should happen only once - while scrolling down
      mirror: false, // whether elements should animate out while scrolling past them
      anchorPlacement: "top-bottom", // defines which position of the element regarding to window should trigger the animation
    });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  // Fetch the borrower's loan status
  useEffect(() => {
    const checkActiveLoan = async () => {
      try {
        const response = await getSingleApiRequest(
          "/api/loans/check-recent-active-loan/"
        );
        const { outstanding_repayment_amount, message } = response;

        if (outstanding_repayment_amount > 0.0) {
          setOutstandingRepaymentAmount(outstanding_repayment_amount);
          setOutstandingMessage(message);
          setOutstandingAmountModal(true); // Show the outstanding amount modal
        } else {
          setShowModal(true); // Show the terms of service modal only if no outstanding amount
        }
      } catch (error) {
        console.error("Error checking active loan:", error);
        // Optional error handling
      }
    };

    checkActiveLoan();
  }, []); // Ensure this runs only once on component mount

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setLoading(true);
    try {
      // Verify the borrower via API
      const response = await postApiRequest("/api/loans/borrower/verify/", {
        phone_number: data.phone_number,
      });

      if (response.message && response.access_token) {
        // Save the token in cookies
        const tokenSaved = saveTokenToCookies(response.access_token);

        if (tokenSaved) {
          toast.success(response.message);

          // Check for an active loan only if token was saved successfully
          const loanStatusResponse = await getSingleApiRequest(
            "/api/loans/check-recent-active-loan/"
          );

          const { outstanding_repayment_amount, message } = loanStatusResponse;

          if (outstanding_repayment_amount > 0.0) {
            // If there's an outstanding repayment amount, show outstanding loan modal
            setOutstandingRepaymentAmount(outstanding_repayment_amount);
            setOutstandingMessage(message);
            setOutstandingAmountModal(true);
          } else {
            // If no active loan, show the terms of service modal
            setShowModal(true);
          }
        } else {
          toast.error("Failed to save access token");
        }
      } else {
        console.error("Verification failed", response.message);
        toast.error(response.message || "Verification failed");
      }
    } catch (error) {
      console.error("API Request Error:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Modal actions
  const handleAccept = () => {
    setShowModal(false); // Close modal
    router.push("/apply-for-a-loan");
  };

  const handleCancel = () => {
    setShowModal(false); // Close modal
    router.push("/"); // Redirect to homepage
  };

  const handleTermsDecline = () => {
    const success = deleteTokenFromCookies();
    if (success) {
      router.push("/");
      // console.log("Token deleted successfully.");
    } else {
      console.error("Failed to delete the token.");
    }
  };

  return (
    <main>
      {/* <ToastContainer /> */}
      {/* Loan Application Section */}
      <section
        className="container w-full lg:h-[100vh] bg-white gap-16 md:gap-24 xl:gap-32 flex flex-col lg:flex-row text-center lg:text-left items-center justify-center space-y-4 md:pt-16 pt-28"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('/assets/coins.webp')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "bottom right",
        }}
      >
        <div className="space-y-2 md:pt-20">
          <div className="relative z-10">
            <h1>
              <span className="morphism px-6 text-gray-800 text-2xl md:text-3xl lg:text-4xl/none rounded-full">
                Get Instant Cash in{" "}
              </span>{" "}
              <br />
              <span className="font-extrabold text-4xl sm:text-5xl md:text-7xl lg:text-9xl text-white">
                24 HOURS
              </span>
            </h1>
            <p className="max-w-[600px] text-gray-200 font-semibold md:text-[16px] sm:pb-6">
              Get instant access to instant cash loans for emergency and
              personal loan within the next 24hrs. Service is available to
              federal and state civil servants under the remita payroll.
            </p>
          </div>
          <Image
            src="/assets/cash-and-coin.png"
            alt="cash and coin"
            width={150}
            height={150}
            className="absolute top-8 right-[2rem] md:right-[20rem] md:h-[200px] md:w-[200px]"
          />
          <Image
            src="/assets/stack-money-gold-coins-3d-cartoon-style-icon-coins-with-dollar-sign-wad-cash-currency-flat-vector-illustration-wealth-investment-success-savings-economy-profit-concept.png"
            alt="cash and coin"
            width={100}
            height={100}
            className="absolute top-[8rem] left-[2rem] md:right-[20rem] md:h-[200px] md:w-[200px]"
          />
        </div>

        <div className="md:w-[400px] w-full md:h-[250px] mb-12">
          {/* Loan Application Form */}
          <form
            className="m-auto bg-background dark:bg-foreground rounded-lg shadow-lg p-10 space-y-4 w-full h-[60%] md:h-full flex flex-col justify-center"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Phone Number Field */}
            <div className="space-y-6 text-left">
              <Label
                htmlFor="phoneNumber"
                className="dark:text-background text-[1rem]"
              >
                Phone Number attached to Remita
              </Label>
              <Input
                id="phoneNumber"
                placeholder="Enter your phone number attached to Remita"
                type="text" // Changed to text
                className="pl-0 rounded-none dark:bg-foreground  text-[1rem]"
                {...register("phone_number")} // Registered as a string
              />

              {/* Display error message if exists */}
              {errors.phone_number && (
                <span className="text-red-500 text-[12px] font-bold">
                  {errors.phone_number.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <Button
              className="w-full bg-red-500 hover:bg-red-400 text-background dark:bg-[#68eda4] font-bold mt-10"
              type="submit"
              disabled={loading} // Disable button while loading
            >
              {loading ? (
                <span className="flex items-center">
                  Verifying
                  <span className="spin mx-2 w-4 h-4 border-2 border-t-2 border-white rounded-full"></span>
                </span>
              ) : (
                "Apply Now"
              )}
            </Button>
          </form>
        </div>
      </section>

      <section className="container w-full py-12 md:h-full md:py-28 md:px-20 flex justify-center items-center">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-28  w-full">
          <div className="space-y-4 text-center lg:text-start w-full">
            <div
              className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800"
              data-aos="fade-up"
            >
              Why Choose SharpCredit?
            </div>
            <h2
              className="text-3xl font-bold tracking-tighter sm:text-[2rem] md:text-5xl md:pt-8 pb-4"
              data-aos="fade-up"
            >
              Fast and Easy Loan Application Process
            </h2>
            <p
              className="text-gray-500 text-[14px]/relaxed dark:text-gray-400"
              data-aos="fade-up"
            >
              SharpCredit offers a user-friendly platform that makes applying
              for a loan quick and easy. Enjoy competitive rates, flexible
              terms, and a fast approval process to get the funds you need
              promptly.
            </p>
            <p
              className="text-gray-500 text-[14px]/relaxed dark:text-gray-400"
              data-aos="fade-up"
            >
              SharpCredit is here to help. Our streamlined application process
              ensures you can access the funds you need without unnecessary
              delays.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row items-center justify-center lg:justify-start">
              <Link
                className="inline-flex primary-button h-10 items-center justify-center rounded-md px-8 text-sm font-medium text-gray-50 shadow transition-colors disabled:pointer-events-none disabled:opacity-50 dark:bg-[#296049] dark:hover:bg-[#296049]/70 dark:focus-visible:ring-[#296049]"
                data-aos="fade-up"
                href="/about-us"
              >
                Learn More
              </Link>
              <Link
                className="inline-flex h-10 items-center justify-center rounded-md border border-[#FA0400] bg-white px-8 text-sm font-medium shadow-sm transition-colors hover:bg-gray-100 hover:text-[#FA0400] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FA0400] disabled:pointer-events-none disabled:opacity-50 dark:border-[#296049] dark:bg-transparent dark:hover:bg-[#296049]/90 dark:hover:text-gray-50 dark:focus-visible:ring-[#296049]"
                data-aos="fade-up"
                href="/register"
              >
                Apply Now
              </Link>
            </div>
          </div>
          <Image
            alt="SharpCredit Loan Application"
            className="mx-auto overflow-hidden rounded-xl shadow-md"
            data-aos="fade-right"
            height={350}
            src="/assets/fast-easy.jpg"
            width={350}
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
              <div
                className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800"
                data-aos="fade-up"
              >
                Contact Us
              </div>
              <h2
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                data-aos="fade-up"
              >
                Get In Touch With SharpCredit
              </h2>
              <p
                className="max-w-[900px] text-gray-500 md:text-xl/relaxed dark:text-gray-300"
                data-aos="fade-up"
              >
                Have questions or need assistance? Our friendly customer support
                team is here to help. Contact us today to learn more about our
                loan products and services.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center text-center gap-6 py-12">
            <div className="flex flex-col justify-center space-y-4">
              <h3
                className="text-2xl font-bold leading-snug lg:text-3xl lg:leading-normal xl:text-4xl"
                data-aos="fade-up"
              >
                Customer Support
              </h3>
              <p
                className="text-sm leading-snug lg:text-md lg:leading-normal xl:text-xl text-gray-600 dark:text-gray-300"
                data-aos="fade-up"
              >
                Our customer support team is available to answer your questions
                and assist you with your loan application. Contact us via phone,
                email, or live chat for quick and efficient service.
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center md:gap-16">
                <div
                  className="flex items-center gap-2 pb-3"
                  data-aos="fade-left"
                >
                  <PhoneIcon
                    size={35}
                    className="p-2 bg-emerald-500 text-white rounded-md cursor-pointer"
                  />
                  <p className="text-gray-800 dark:text-gray-400 text-[20px]">
                    0903-7978-735
                  </p>
                </div>
                <div
                  className="flex items-center gap-2 pb-3"
                  data-aos="fade-right"
                >
                  <Mail
                    size={35}
                    className="p-2 bg-red-500 text-white rounded-md cursor-pointer"
                  />
                  <p className="text-gray-800 dark:text-gray-400 text-[20px]">
                    info@sharpcreditng.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showModal && (
        <Modal title="Terms of Service" onClose={() => setShowModal(false)}>
          <p className="text-black">
            Lender can obtain my data from 3rd parties, deduct my salary at
            source and accounts linked to me at default.
          </p>
          <div className="flex justify-between mt-4">
            <Button
              variant="outline"
              onClick={() => {
                handleTermsDecline();
                setShowModal(false);
              }}
            >
              Cancel
            </Button>
            <Button
              className="bg-red-600 text-white dark:bg-green-500 dark:text-black"
              onClick={handleAccept}
            >
              Accept
            </Button>
          </div>
        </Modal>
      )}

      {/* Outstanding Repayment Modal */}
      {outstandingAmountModal && (
        <Modal
          title="Outstanding Repayment"
          onClose={() => {
            setOutstandingAmountModal(false);
            router.push("/");
          }}
        >
          <p className="text-black text-[1.2rem]">{outstandingMessage}</p>
          <p className="text-black text-[1.2rem]">
            Outstanding Repayment Amount: {outstandingRepaymentAmount}
          </p>
          <div className="flex justify-end mt-4">
            <button
              className="bg-red-600 text-white py-2 px-4 rounded"
              onClick={() => {
                setOutstandingAmountModal(false);
                router.push("/");
              }}
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </main>
  );
}
