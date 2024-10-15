"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { getSingleApiRequest, updateApiRequest } from "@/lib/apiRequest";
import LoadingSpinner from "../components/LoadingSpinner";
import Image from "next/image";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/utils/firebase";
import { getTokenFromCookies } from "@/lib/cookies";
import { toast, ToastContainer } from "react-toastify";
import { Edit } from "lucide-react";
import {
  getGenderUpdateFlagFromCookies,
  saveGenderUpdateFlagToCookies,
} from "@/lib/genderUpdate";

// Zod schema for form validation
const schema = z.object({
  firstName: z.string().min(1, { message: "First name is required" }),
  lastName: z.string().min(1, { message: "Last name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  phoneNumber: z
    .string()
    .length(11, { message: "Phone Number must be 11 digits" }),
  gender: z.string().nonempty({ message: "Gender is required" }),
});

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  gender: string;
  profileImageUrl: string;
  accountName: string;
  accountNumber: string;
  bankName: string;
  remitaID: string;
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(false);
  const [profileImageUrl, setProfileImageUrl] = useState<string | null>(null);
  const [initialGender, setInitialGender] = useState<string>("");
  const [isGenderUpdated, setIsGenderUpdated] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  // Fetch user profile data
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        const data = await getSingleApiRequest("/api/borrowers_me/");
        const fetchedData: FormData = {
          firstName: data.first_name || "",
          lastName: data.last_name || "",
          email: data.email || "",
          phoneNumber: data.phone_number || "",
          gender: data.gender || "",
          profileImageUrl: data.profile_image_url || "",
          accountName: data.account_name || "",
          accountNumber: data.account_number || "",
          bankName: data.bank_name || "",
          remitaID: data.remita_customer_id || "",
        };

        setProfileImageUrl(fetchedData.profileImageUrl);
        setInitialGender(fetchedData.gender);
        reset(fetchedData);
      } catch (error) {
        console.error("Failed to fetch profile data:", error);
        toast.error("Failed to load profile data.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [reset]);

  // Handle form submission
  const onSubmit: SubmitHandler<FormData> = async (formData) => {
    setLoading(true);
    try {
      const token = getTokenFromCookies();
      const endpoint = "/api/borrowers/update-profile/";

      // Check if gender was already updated
      const genderUpdated = getGenderUpdateFlagFromCookies();

      if (!genderUpdated) {
        const dataToSubmit = {
          profile_image_url: formData.profileImageUrl,
          gender: formData.gender,
        };

        await updateApiRequest(endpoint, token, dataToSubmit);

        // Set the flag that gender has been updated
        saveGenderUpdateFlagToCookies();
        toast.success("Profile updated successfully!");
      } else {
        toast.error("You can only update your gender once.");
      }
    } catch (error: any) {
      console.error("Failed to update profile:", error.message);
      toast.error("Profile update failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /// Handle file upload
  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const storageRef = ref(storage, `profile_pictures/${file.name}`);
    setLoading(true); // Start loading

    try {
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      setProfileImageUrl(downloadURL); // Set uploaded image URL
      toast.success("Image uploaded successfully!");
    } catch (error) {
      console.error("Image upload failed:", error);
      toast.error("Image upload failed. Please try again.");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  if (loading && !profileImageUrl) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <main className="relative w-full flex justify-start max-h-[110vh]">
      <ToastContainer />
      <section className="flex flex-col rounded-lg py-8 w-full max-w-lg md:max-w-md md:px-8 md:w-96 sm:px-4">
        <h3 className="font-extrabold pb-8">Profile</h3>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 flex flex-col items-center text-black dark:text-white mb-10"
        >
          <label htmlFor="profile-picture-upload" className="relative">
            {/* Profile image or fallback */}
            <Image
              src={profileImageUrl || "/assets/noavatar.png"}
              alt="Profile Picture"
              width={150}
              height={150}
              className="rounded-full cursor-pointer"
            />

            {/* Spinner overlay while loading */}
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full">
                <div className="loader"></div> {/* Custom spinner */}
              </div>
            )}

            {/* Hidden file input */}
            <input
              id="profile-picture-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange} // Handle image file changes
            />
            <Edit
              size={25}
              className="bg-red-500 text-white absolute bottom-0"
            />
          </label>

          <ProfileInput
            id="remitaID"
            label="Remita ID:"
            register={register("remitaID")}
            readOnly
            errors={errors.remitaID}
          />
          <ProfileInput
            id="name"
            label="Name:"
            register={register("firstName")}
            readOnly
            errors={errors.firstName}
          />
          <ProfileInput
            id="lastName"
            label="Last Name:"
            register={register("lastName")}
            readOnly
            errors={errors.lastName}
          />
          <ProfileInput
            id="email"
            label="Email:"
            type="email"
            register={register("email")}
            readOnly
            errors={errors.email}
          />
          <ProfileInput
            id="phoneNumber"
            label="Phone Number:"
            type="tel"
            register={register("phoneNumber")}
            readOnly
            errors={errors.phoneNumber}
          />

          <div className="flex items-center gap-2 w-full">
            <Label htmlFor="gender">Gender:</Label>
            <select
              id="gender"
              disabled={isGenderUpdated}
              {...register("gender")}
              className="w-full bg-transparent focus:outline-none px-0 py-2"
            >
              <option className="dark:text-black" value="" disabled>
                Select Gender
              </option>
              <option className="dark:text-black" value="male">
                Male
              </option>
              <option className="dark:text-black" value="female">
                Female
              </option>
            </select>
            {errors.gender && (
              <span className="text-red-500 text-sm">
                {errors.gender.message}
              </span>
            )}
          </div>

          <Button
            className="w-full px-6 py-2.5 mb-12 text-center text-white bg-[#B91C1C] rounded-full hover:bg-transparent border border-[#B91C1C] hover:text-foreground"
            type="submit"
            disabled={loading}
          >
            {loading ? "Updating Profile..." : "Update Profile"}
          </Button>
        </form>
      </section>
    </main>
  );
}

// Profile Input Component for Reusability
interface ProfileInputProps {
  id: string;
  label: string;
  type?: string;
  register: any;
  readOnly?: boolean;
  errors?: any;
}

const ProfileInput: React.FC<ProfileInputProps> = ({
  id,
  label,
  type = "text",
  register,
  readOnly,
  errors,
}) => (
  <div className="flex items-center gap-6 w-full">
    <Label htmlFor={id}>{label}</Label>
    <Input id={id} type={type} {...register} readOnly={readOnly} />
    {errors && <span className="text-red-500 text-sm">{errors.message}</span>}
  </div>
);
