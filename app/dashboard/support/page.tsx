"use client";

import React, { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Image from "next/image";
import { FaArrowCircleLeft } from "react-icons/fa";
import { ModeToggle } from "@/utils/modeToggler";
import { getSingleApiRequest } from "@/lib/apiRequest"; // Assuming your API fetch function is here
// import "react-toastify/ReactToastify.css";

const CreateNewBorrowerPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectionOption, setSelectionOption] = useState(""); // State for dropdown selection
  const [comments, setComments] = useState(""); // State for the textarea

  // Fetch user data when the component mounts
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await getSingleApiRequest("/api/borrowers_me/");
        const { first_name, last_name, phone_number } = data; // Assuming API returns these fields
        setFullName(`${first_name} ${last_name}`);
        setPhoneNumber(`${phone_number}`);
      } catch (error) {
        toast.error("Failed to load user data");
      }
    };

    fetchUserData();
  }, []);

  // Handle form submission
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);

    // You can handle the form submission logic here, like posting data to another endpoint
    // After processing, stop loading
    setLoading(false);
    toast.success("Form submitted successfully");
  };

  return (
    <div>
      <ToastContainer />
      <section className="flex items-center justify-center h-full w-full">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 shadow-xl lg:shadow-none mx-auto w-full md:max-w-[45vw] p-10 rounded-md dark:bg-[#272727]"
          aria-label="borrower-form"
        >
          {/* <Link href="/" aria-label="homepage">
            <div className="flex lg:hidden items-center justify-center p-4 rounded-md text-white font-bold text-2xl gap-2 bg-gradient-to-r from-orange-300 via-orange-400 to-red-600 dark:from-indigo-500 dark:via-sky-500 dark:to-emerald-500">
              <Image
                src="/assets/sharp_credit.webp"
                alt="sharp credit brand logo"
                height={50}
                width={50}
              />
              <p>Sharp Credit</p>
            </div>
          </Link> */}

          <div className="space-y-2">
            <h2 className="text-xl font-bold dark:text-foreground">
              We{"'"}re Here to Help.
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Sunmit your Complaint.
            </p>
          </div>

          {/* Full Name */}
          <div className="dark:text-foreground">
            <div className="border-b border-gray-300 flex items-center gap-2">
              <Input
                id="full-name"
                value={fullName}
                readOnly
                placeholder="Full Name"
                className="border-b-0 border-gray-300 bg-transparent p-0 text-[1rem]"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="dark:text-foreground">
            <div className="border-b border-gray-300 flex items-center gap-2">
              <Input
                id="phone-number"
                value={phoneNumber}
                readOnly
                placeholder="Phone Number"
                className="border-b-0 border-gray-300 bg-transparent p-0 text-[1rem]"
              />
            </div>
          </div>

          {/* Dropdown Selection */}
          <div className="dark:text-foreground">
            <div className="border-b border-gray-300 flex items-center gap-2">
              <select
                id="selection"
                value={selectionOption}
                onChange={(e) => setSelectionOption(e.target.value)}
                className="w-full bg-transparent focus:outline-none px-0 py-2"
              >
                <option className="dark:text-black" value="" disabled>
                  Select an option
                </option>
                <option className="dark:text-black" value="option1">
                  Option 1
                </option>
                <option className="dark:text-black" value="option2">
                  Option 2
                </option>
                <option className="dark:text-black" value="option3">
                  Option 3
                </option>
                <option className="dark:text-black" value="option4">
                  Option 4
                </option>
              </select>
            </div>
          </div>

          {/* Textarea for comments */}
          <div className="dark:text-foreground">
            <div className="border-b border-gray-300 flex flex-col gap-2">
              <textarea
                id="comments"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Comments"
                rows={6}
                className="w-full bg-transparent focus:outline-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full primary-button dark:bg-emerald-500"
          >
            {loading ? (
              <span className="flex items-center">
                Updating...{" "}
                <span className="spin mx-2 w-4 h-4 border-2 border-t-2 border-white rounded-full"></span>
              </span>
            ) : (
              "Update Information"
            )}
          </Button>
        </form>
      </section>
    </div>
  );
};

export default CreateNewBorrowerPage;
