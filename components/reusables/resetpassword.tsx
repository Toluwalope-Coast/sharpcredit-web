"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { z } from "zod";

interface ResetPasswordProps {}

export const ResetPasswordPage: React.FC<ResetPasswordProps> = ({}) => {
  const [oldPassword, setOldPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string>("");
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetPassword, setResetPassword] = useState(false);

  const togglePasswordVisibility = (type: string) => {
    switch (type) {
      case "old":
        setShowOldPassword((prevShowPassword) => !prevShowPassword);
        break;
      case "new":
        setShowNewPassword((prevShowPassword) => !prevShowPassword);
        break;
      case "confirm":
        setShowConfirmPassword((prevShowPassword) => !prevShowPassword);
        break;
      default:
        break;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const passwordSchema = z.string().min(8).max(16);
    const confirmPasswordSchema = z.string().min(8).max(16);

    try {
      passwordSchema.parse(password);
      confirmPasswordSchema.parse(confirmPassword);

      if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
      }

      // Add your API call here

      setResetPassword(true);
    } catch (err: unknown) {
      if (err instanceof z.ZodError) {
        const errorMessage =
          err.errors[0]?.message || "Failed to reset password";
        setError(errorMessage);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-65vh flex justify-start items-center">
      {resetPassword ? (
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center bg-gray-200 dark:bg-gray-900 bg-opacity-80 z-10">
          <h2>Password reset successfully</h2>
        </div>
      ) : (
        <form
          className="bg-white dark:bg-background rounded-lg p-10 space-y-4 max-w-md w-full"
          onSubmit={handleSubmit}
        >
          <div className="space-y-4">
            <div className="relative">
              <input
                type={showOldPassword ? "text" : "password"}
                value={oldPassword}
                placeholder="Old Password"
                onChange={(e) => setOldPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("old")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                {showOldPassword ? (
                  <EyeOff size={20} color="#ccc" />
                ) : (
                  <Eye size={20} color="#ccc" />
                )}
              </button>
            </div>
            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                value={password}
                placeholder="New Password"
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("new")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                {showNewPassword ? (
                  <EyeOff size={20} color="#ccc" />
                ) : (
                  <Eye size={20} color="#ccc" />
                )}
              </button>
            </div>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                placeholder="Confirm Password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("confirm")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} color="#ccc" />
                ) : (
                  <Eye size={20} color="#ccc" />
                )}
              </button>
            </div>
            {error && <p className="text-red-500 font-semibold">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg"
            >
              <span className="flex items-center justify-center">
                {loading ? "Resetting..." : "Submit"}
                {loading && (
                  <span className="animate-spin h-5 w-5 ml-2 border-b-2 border-white rounded-full"></span>
                )}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
