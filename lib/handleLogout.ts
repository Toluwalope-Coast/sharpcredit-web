"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { deleteTokenFromCookies } from "@/lib/cookies"; // Adjust the import path as needed

export const useHandleLogout = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false); // Track unmount state
  const router = useRouter();

  // Function to confirm and perform logout
  const confirmLogout = useCallback(async () => {
    try {
      await deleteTokenFromCookies();
      router.replace("/login"); // Replace history to avoid back navigation
    } catch (error) {
      console.error("Failed to logout:", error);
    } finally {
      setIsModalVisible(false);
    }
  }, [router]);

  // Function to handle logout and unmount the component immediately
  const handleLogout = useCallback(() => {
    setIsUnmounted(true); // Trigger unmount
    setIsModalVisible(true); // Show modal for confirmation
  }, []);

  const cancelLogout = useCallback(() => {
    setIsUnmounted(false); // Re-mount if logout is canceled
    setIsModalVisible(false);
  }, []);

  return {
    isModalVisible,
    isUnmounted,
    confirmLogout,
    handleLogout,
    cancelLogout,
  };
};
