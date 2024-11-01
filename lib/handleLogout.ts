"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { deleteTokenFromCookies } from "@/lib/cookies"; // Adjust the import path as needed

export const useHandleLogout = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);
  const router = useRouter();

  // Confirm and perform logout
  const confirmLogout = useCallback(async () => {
    try {
      await deleteTokenFromCookies();
      router.replace("/login");
    } catch (error) {
      console.error("Failed to logout:", error);
    } finally {
      setIsUnmounted(true); // Only set unmounted state after logout confirmation
      setIsModalVisible(false);
    }
  }, [router]);

  // Trigger logout process and show confirmation modal
  const handleLogout = useCallback(() => {
    setIsModalVisible(true);
  }, []);

  const cancelLogout = useCallback(() => {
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
