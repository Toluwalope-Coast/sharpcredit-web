import { deleteTokenFromCookies } from "./cookies";
import { useRouter } from "next/navigation";

export const useHandleLogout = () => {
  const router = useRouter();

  // Function to handle logout immediately
  const handleLogout = () => {
    try {
      // Delete the token cookie
      const isTokenDeleted = deleteTokenFromCookies();

      if (isTokenDeleted) {
        // Immediately redirect to the login page
        router.push("/login");
      } else {
        console.error("Failed to delete the token");
      }
    } catch (err) {
      console.error(`Failed to logout: ${err}`);
    }
  };

  return handleLogout;
};
