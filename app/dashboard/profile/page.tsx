"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect, useRef } from "react";
import { getSingleApiRequest, updateApiRequest } from "@/lib/apiRequest";
import LoadingSpinner from "../components/LoadingSpinner";
import Image from "next/image";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/utils/firebase";
import { getTokenFromCookies } from "@/lib/cookies";
import { Edit } from "lucide-react";
import {
  getGenderUpdateFlagFromCookies,
  saveGenderUpdateFlagToCookies,
} from "@/lib/genderUpdate";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.min.css";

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
        setInitialGender(fetchedData.gender); // Set initial gender
        setIsGenderUpdated(getGenderUpdateFlagFromCookies()); // Check if gender was updated before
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
    setLoading(true); // Start loading
    try {
      const token = getTokenFromCookies(); // Get auth token
      const endpoint = "/api/borrowers/update-profile/"; // API endpoint for updating profile

      // Prepare data to submit
      const dataToSubmit = {
        profile_image_url: profileImageUrl || formData.profileImageUrl, // Correct the key for profile image
        gender: formData.gender, // Always include gender
      };

      // Make API request to update profile
      await updateApiRequest(endpoint, token, dataToSubmit);

      toast.success("Profile updated successfully!"); // Success message
    } catch (error) {
      console.error("Failed to update profile:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Failed to update profile. Please try again.";
      toast.error(errorMessage); // Error message
    } finally {
      setLoading(false); // Stop loading
    }
  };

  /**
   * Handles the file change event and uploads the selected file to Firebase Storage.
   * Then updates the user's profile with the uploaded image URL.
   * @param {React.ChangeEvent<HTMLInputElement>} event - The file input change event.
   */
  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return; // Return early if no file is selected

    setLoading(true); // Start loading spinner

    try {
      // Upload the file to Firebase Storage
      const downloadURL = await uploadFileToStorage(file);
      setProfileImageUrl(downloadURL); // Set uploaded image URL in state
      toast.success("Image uploaded successfully!");

      // Update the profile with the uploaded image URL and gender
      await updateUserProfile(downloadURL);
      toast.success("Profile updated successfully with new image!");
    } catch (error) {
      console.error("Image upload or profile update failed:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Something went wrong.";
      toast.error(errorMessage); // Show error message in toast
    } finally {
      setLoading(false); // Stop loading spinner
    }
  };

  /**
   * Uploads a file to Firebase Storage and returns the download URL.
   * @param {File} file - The file to be uploaded.
   * @returns {Promise<string>} The download URL of the uploaded file.
   */
  const uploadFileToStorage = async (file: File): Promise<string> => {
    const storageRef = ref(storage, `profile_pictures/${file.name}`);
    const snapshot = await uploadBytes(storageRef, file); // Upload the file
    return await getDownloadURL(snapshot.ref); // Get the download URL of the uploaded file
  };

  /**
   * Updates the user profile with the new image URL and existing gender.
   * @param {string} imageUrl - The new profile image URL.
   * @returns {Promise<void>} Resolves when the profile update is successful.
   */
  const updateUserProfile = async (imageUrl: string): Promise<void> => {
    const token = getTokenFromCookies(); // Retrieve the token from cookies
    const endpoint = "/api/borrowers/update-profile/"; // API endpoint for updating profile

    const dataToSubmit = {
      profile_image_url: imageUrl, // Use the new profile image URL
      gender: initialGender || "not-specified", // Keep the current gender or default to 'not-specified'
    };

    // Make the API request to update the profile with the new data
    await updateApiRequest(endpoint, token, dataToSubmit);
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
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
    <section className="flex flex-col rounded-lg w-full h-full max-w-lg md:max-w-md md:px-8 md:w-96 sm:px-4">
      <div className="flex flex-col p-6">
        <h4>Profile</h4>
        <p className="text-sm pt-[-10px] font-normal">
          Manage your profile settings.
        </p>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 flex flex-col w-full items-center text-black dark:text-white mb-12 p-8 md:p-0"
      >
        <label htmlFor="profile-picture-upload" className="relative">
          <Image
            src={profileImageUrl || "/assets/noavatar.png"}
            alt="Profile Picture"
            width={150}
            height={150}
            className="rounded-full cursor-pointer max-w-[150px] max-h-[150px]"
          />

          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full">
              <div className="loader"></div>
            </div>
          )}

          <input
            ref={fileInputRef}
            id="profile-picture-upload"
            type="file"
            accept="image/*"
            className="hidden cursor-pointer"
            onChange={handleFileChange}
          />
          <Edit
            size={25}
            className="bg-red-500 dark:bg-green-500 text-white absolute bottom-0 cursor-pointer"
            onClick={triggerFileInput}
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
          label="First Name:"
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

        <div className="flex items-center gap-2 w-full text-black dark:text-white">
          <Label htmlFor="gender">Gender:</Label>
          <select
            id="gender"
            disabled={isGenderUpdated} // Disable the select field if gender is updated
            {...register("gender")}
            className="w-full bg-transparent focus:outline-none px-0 py-2 text-right text-black dark:text-white"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        {errors.gender && (
          <span className="text-red-500 text-sm">{errors.gender.message}</span>
        )}

        <Button
          type="submit"
          disabled={loading}
          className="bg-red-500 dark:bg-green-500 text-white px-4"
        >
          {loading ? (
            <span className="flex items-center">
              Updating...{" "}
              <span className="spin mx-2 w-4 h-4 border-2 border-t-2 border-white rounded-full"></span>
            </span>
          ) : (
            "Update Profile"
          )}
        </Button>
      </form>
    </section>
  );
}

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
  readOnly = false,
  errors,
}) => (
  <div className="flex items-center gap-2 w-full">
    <Label htmlFor={id}>{label}</Label>
    <Input
      id={id}
      type={type}
      readOnly={readOnly}
      {...register}
      className="w-full bg-transparent focus:outline-none px-0 py-2 text-right text-black dark:text-white border-b-0"
    />
    {errors && <span className="text-red-500 text-sm">{errors.message}</span>}
  </div>
);
