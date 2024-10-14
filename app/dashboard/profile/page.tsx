"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { getSingleApiRequest } from "@/lib/apiRequest";
import LoadingSpinner from "../components/LoadingSpinner";
import Image from "next/image";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/utils/firebase";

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
  accountName: string;
  accountNumber: string;
  bankName: string;
  remitaID: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [initialData, setInitialData] = useState<FormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  // Fetch user profile from API
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        const data = await getSingleApiRequest("/api/borrowers_me/"); // Fetch data from API
        const fetchedData: FormData = {
          name: `${data.first_name} ${data.last_name}`, // Combine first_name and last_name
          email: data.email,
          phoneNumber: data.phone_number || "",
          accountName: data.wema_account_name,
          accountNumber: data.account_number,
          bankName: data.bank_name,
          remitaID: data.remita_customer_id,
        };
        setInitialData(fetchedData);
        reset(fetchedData); // Populate the form with fetched data
      } catch (error) {
        console.error("Failed to fetch profile data:", error);
        toast.error("Failed to load profile data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [reset]);

  // Handle form submission
  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setLoading(true);
    try {
      // console.log("Profile data to submit:", data);
      // Here you would send the updated profile data to the server
      // For example, using a PUT or PATCH request:
      // await updateProfileData(data);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const storageRef = ref(storage, `profile_pictures/${file.name}`);

    try {
      // Upload file to Firebase Storage
      const snapshot = await uploadBytes(storageRef, file);
      toast.success("Image uploaded successfully!");

      // Get the download URL after the upload
      const downloadURL = await getDownloadURL(snapshot.ref);
      console.log("File available at", downloadURL);

      // You can now use the downloadURL, e.g., to update the user's profile picture
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Image upload failed. Please try again.");
    }
  };

  if (loading && !initialData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <main className="relative w-full flex justify-start max-h-[100vh]">
      <section className="flex flex-col rounded-lg py-8 w-full max-w-lg md:max-w-md md:px-8 md:w-96 sm:px-4">
        <h3 className="font-extrabold pb-8">Profile</h3>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 flex flex-col items-center"
        >
          <label htmlFor="profile-picture-upload">
            <Image
              src="/assets/noavatar.png"
              alt="Profile Picture"
              width={150}
              height={150}
              className="rounded-full cursor-pointer"
            />
            <input
              id="profile-picture-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange} // Add your handler for file changes
            />
          </label>

          {/* Remita Customer ID Field */}
          <div className="flex items-center gap-2">
            <Label htmlFor="name">Remita ID:</Label>
            <Input
              id="remitaID"
              placeholder="Remita ID"
              className="dark:bg-transparent block w-full px-6 text-foreground bg-none border-b-0 font-bold rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
              {...register("remitaID")}
              readOnly
            />
            {errors.remitaID && (
              <span className="text-red-500 text-sm">
                {errors.remitaID.message}
              </span>
            )}
          </div>

          {/* Name Field */}
          <div className="flex items-center gap-2">
            <Label htmlFor="name">Name:</Label>
            <Input
              id="name"
              placeholder="Enter your name"
              className="dark:bg-transparent block w-full px-6 text-foreground bg-none border-b-0 font-bold rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
              {...register("name")}
              readOnly
            />
            {errors.name && (
              <span className="text-red-500 text-sm">
                {errors.name.message}
              </span>
            )}
          </div>

          {/* Email Field */}
          <div className="flex items-center gap-2">
            <Label htmlFor="email">Email:</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="dark:bg-transparent block w-full px-6 text-foreground bg-none border-b-0 font-bold rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
              {...register("email")}
              readOnly
            />
            {errors.email && (
              <span className="text-red-500 text-sm">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Phone Number Field */}
          <div className="flex items-center gap-2">
            <Label htmlFor="phoneNumber">Phone Number:</Label>
            <Input
              id="phoneNumber"
              type="phone"
              placeholder="Enter your phone number"
              className="dark:bg-transparent block w-full px-6 text-foreground bg-none border-b-0 font-bold rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
              {...register("phoneNumber")}
              readOnly
            />
            {errors.phoneNumber && (
              <span className="text-red-500 text-sm">
                {errors.phoneNumber.message}
              </span>
            )}
          </div>

          {/* Account Name Field */}
          <div className="flex items-center gap-2">
            <Label htmlFor="phoneNumber">Account Name:</Label>
            <Input
              id="accountName"
              type="text"
              placeholder="Enter your account name"
              className="dark:bg-transparent block w-full px-6 text-foreground bg-none border-b-0 font-bold rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
              {...register("accountName")}
              readOnly
            />
            {errors.accountName && (
              <span className="text-red-500 text-sm">
                {errors.accountName.message}
              </span>
            )}
          </div>

          {/* Account Number Field */}
          <div className="flex items-center gap-2">
            <Label htmlFor="phoneNumber">Account Number:</Label>
            <Input
              id="accountNumber"
              type="number"
              placeholder="Enter your account number"
              className="dark:bg-transparent block w-full px-6 text-foreground bg-none border-b-0 font-bold rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
              {...register("accountNumber")}
              readOnly
            />
            {errors.accountNumber && (
              <span className="text-red-500 text-sm">
                {errors.accountNumber.message}
              </span>
            )}
          </div>

          {/* Bank Name Field */}
          <div className="flex items-center gap-2">
            <Label htmlFor="phoneNumber">Bank Name:</Label>
            <Input
              id="bankName"
              type="text"
              placeholder="Enter your bank name"
              className="dark:bg-transparent block w-full px-6 text-foreground bg-none border-b-0 font-bold rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
              {...register("bankName")}
              readOnly
            />
            {errors.bankName && (
              <span className="text-red-500 text-sm">
                {errors.bankName.message}
              </span>
            )}
          </div>

          {/* Submit Button */}
          {/* <Button
            className="items-center justify-center w-full px-6 py-2.5 text-center text-white duration-200 bg-[#B91C1C] border-2 border-[#B91C1C] rounded-full inline-flex hover:bg-transparent hover:border-black hover:text-foreground focus:outline-none focus-visible:outline-black text-sm focus-visible:ring-black dark:bg-[#68eda4]"
            type="submit"
            disabled={loading}
          >
            {loading ? <LoadingSpinner /> : "Update Profile"}
          </Button> */}
        </form>
      </section>
    </main>
  );
}
