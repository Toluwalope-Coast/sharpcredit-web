import { useEffect, useRef } from "react";
import { deleteTokenFromCookies } from "./cookies";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export const useHandleLogout = () => {
  const router = useRouter();
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const handleLogout = () => {
    const isTokenDeleted = deleteTokenFromCookies();

    if (isTokenDeleted) {
      toast.success("Successfully logged out");

      setTimeout(() => {
        router.push("/login");
      }, 500);
    } else {
      toast.error("Failed to log out");
    }
  };

  return handleLogout;
};
