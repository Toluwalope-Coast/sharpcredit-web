// "use client";

// import { useState } from "react";
// import { Eye, EyeOff } from "lucide-react";
// import { z } from "zod";

// interface ResetPasswordProps {}

// export const ResetPasswordPage: React.FC<ResetPasswordProps> = ({}) => {
//   const [oldPassword, setOldPassword] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [error, setError] = useState<string>("");
//   const [showOldPassword, setShowOldPassword] = useState(false);
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [resetPassword, setResetPassword] = useState(false);

//   const togglePasswordVisibility = (type: string) => {
//     switch (type) {
//       case "old":
//         setShowOldPassword((prevShowPassword) => !prevShowPassword);
//         break;
//       case "new":
//         setShowNewPassword((prevShowPassword) => !prevShowPassword);
//         break;
//       case "confirm":
//         setShowConfirmPassword((prevShowPassword) => !prevShowPassword);
//         break;
//       default:
//         break;
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     const passwordSchema = z.string().min(8).max(16);
//     const confirmPasswordSchema = z.string().min(8).max(16);

//     try {
//       passwordSchema.parse(password);
//       confirmPasswordSchema.parse(confirmPassword);

//       if (password !== confirmPassword) {
//         throw new Error("Passwords do not match");
//       }

//       // Add your API call here

//       setResetPassword(true);
//     } catch (err: unknown) {
//       if (err instanceof z.ZodError) {
//         const errorMessage =
//           err.errors[0]?.message || "Failed to reset password";
//         setError(errorMessage);
//       } else if (err instanceof Error) {
//         setError(err.message);
//       } else {
//         setError("An unexpected error occurred");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="relative w-full h-65vh flex justify-start items-center">
//       {resetPassword ? (
//         <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center bg-gray-200 dark:bg-gray-900 bg-opacity-80 z-10">
//           <h2>Password reset successfully</h2>
//         </div>
//       ) : (
//         <form
//           className="bg-white dark:bg-background rounded-lg p-10 space-y-4 max-w-md w-full"
//           onSubmit={handleSubmit}
//         >
//           <div className="space-y-4">
//             <div className="relative">
//               <input
//                 type={showOldPassword ? "text" : "password"}
//                 value={oldPassword}
//                 placeholder="Old Password"
//                 onChange={(e) => setOldPassword(e.target.value)}
//                 required
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#B91C1C]"
//               />
//               <button
//                 type="button"
//                 onClick={() => togglePasswordVisibility("old")}
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center"
//               >
//                 {showOldPassword ? (
//                   <EyeOff size={20} color="#ccc" />
//                 ) : (
//                   <Eye size={20} color="#ccc" />
//                 )}
//               </button>
//             </div>
//             <div className="relative">
//               <input
//                 type={showNewPassword ? "text" : "password"}
//                 value={password}
//                 placeholder="New Password"
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#B91C1C]"
//               />
//               <button
//                 type="button"
//                 onClick={() => togglePasswordVisibility("new")}
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center"
//               >
//                 {showNewPassword ? (
//                   <EyeOff size={20} color="#ccc" />
//                 ) : (
//                   <Eye size={20} color="#ccc" />
//                 )}
//               </button>
//             </div>
//             <div className="relative">
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 value={confirmPassword}
//                 placeholder="Confirm Password"
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 required
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#B91C1C]"
//               />
//               <button
//                 type="button"
//                 onClick={() => togglePasswordVisibility("confirm")}
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center"
//               >
//                 {showConfirmPassword ? (
//                   <EyeOff size={20} color="#ccc" />
//                 ) : (
//                   <Eye size={20} color="#ccc" />
//                 )}
//               </button>
//             </div>
//             {error && <p className="text-red-500 font-semibold">{error}</p>}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg"
//             >
//               <span className="flex items-center justify-center">
//                 {loading ? "Resetting..." : "Submit"}
//                 {loading && (
//                   <span className="animate-spin h-5 w-5 ml-2 border-b-2 border-white rounded-full"></span>
//                 )}
//               </span>
//             </button>
//           </div>
//         </form>
//       )}
//     </div>
//   );
// };

"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

// Define the validation schema using Zod
const passwordSchema = z
  .object({
    oldPassword: z
      .string()
      .min(6, "Old password must be at least 6 characters"),
    newPassword: z
      .string()
      .min(6, "New password must be at least 6 characters"),
    confirmNewPassword: z
      .string()
      .min(6, "Confirm new password must be at least 6 characters"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  });

type PasswordFormInputs = z.infer<typeof passwordSchema>;

export default function ResetPasswordPage() {
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordFormInputs>({
    resolver: zodResolver(passwordSchema),
  });

  const onSubmit = (data: PasswordFormInputs) => {
    console.log(data);
    // Handle form submission
  };

  return (
    <section>
      <div className="bg-white relative items-center w-full px-3 pb-8 max-w-7xl">
        <div className="w-full max-w-md md:max-w-sm md:px-0 md:w-96 sm:px-4">
          {/* <div className="flex flex-col">
            <div>
              <h2 className="text-4xl text-black">Reset password</h2>
            </div>
          </div> */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mt-4 space-y-6">
              <div className="col-span-full">
                <label className="block mb-3 text-sm font-medium text-gray-600">
                  Old Password
                </label>
                <div className="relative">
                  <input
                    type={showOldPassword ? "text" : "password"}
                    placeholder="******"
                    className="block w-full px-6 py-3 text-black bg-white border border-gray-200 rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
                    {...register("oldPassword")}
                  />
                  <div
                    className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                    onClick={() => setShowOldPassword(!showOldPassword)}
                  >
                    {showOldPassword ? (
                      <AiFillEyeInvisible size={20} />
                    ) : (
                      <AiFillEye size={20} />
                    )}
                  </div>
                </div>
                {errors.oldPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.oldPassword.message}
                  </p>
                )}
              </div>
              <div className="col-span-full">
                <label className="block mb-3 text-sm font-medium text-gray-600">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    placeholder="******"
                    className="block w-full px-6 py-3 text-black bg-white border border-gray-200 rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
                    {...register("newPassword")}
                  />
                  <div
                    className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? (
                      <AiFillEyeInvisible size={20} />
                    ) : (
                      <AiFillEye size={20} />
                    )}
                  </div>
                </div>
                {errors.newPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.newPassword.message}
                  </p>
                )}
              </div>
              <div className="col-span-full">
                <label className="block mb-3 text-sm font-medium text-gray-600">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmNewPassword ? "text" : "password"}
                    placeholder="******"
                    className="block w-full px-6 py-3 text-black bg-white border border-gray-200 rounded-full appearance-none placeholder:text-gray-400 focus:border-[#B91C1C] focus:outline-none focus:ring-[#B91C1C] sm:text-sm"
                    {...register("confirmNewPassword")}
                  />
                  <div
                    className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                    onClick={() =>
                      setShowConfirmNewPassword(!showConfirmNewPassword)
                    }
                  >
                    {showConfirmNewPassword ? (
                      <AiFillEyeInvisible size={20} />
                    ) : (
                      <AiFillEye size={20} />
                    )}
                  </div>
                </div>
                {errors.confirmNewPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.confirmNewPassword.message}
                  </p>
                )}
              </div>
              <div className="col-span-full">
                <button
                  type="submit"
                  className="items-center justify-center w-full px-6 py-2.5 text-center text-white duration-200 bg-[#B91C1C] border-2 border-[#B91C1C] rounded-full inline-flex hover:bg-transparent hover:border-black hover:text-black focus:outline-none focus-visible:outline-black text-sm focus-visible:ring-black"
                >
                  Submit your request
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
