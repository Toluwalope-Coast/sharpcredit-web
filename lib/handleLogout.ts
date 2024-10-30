"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { deleteTokenFromCookies } from "@/lib/cookies"; // Adjust the import path as needed

// Custom hook for handling logout with a confirmation modal
export const useHandleLogout = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const router = useRouter();

  // Function to confirm and perform logout
  const confirmLogout = useCallback(async () => {
    try {
      await deleteTokenFromCookies();
      router.replace("/login"); // Replace history to avoid back navigation
    } catch (error) {
      console.error("Failed to logout:", error);
    } finally {
      setIsModalVisible(false); // Ensure modal is hidden regardless of success/failure
    }
  }, [router]);

  // Functions to show or hide the modal
  const handleLogout = useCallback(() => setIsModalVisible(true), []);
  const cancelLogout = useCallback(() => setIsModalVisible(false), []);

  return {
    isModalVisible,
    confirmLogout,
    handleLogout,
    cancelLogout,
  };
};
