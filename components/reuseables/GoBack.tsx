// @/components/GoBack.tsx
"use client";

import { useRouter } from "next/navigation";

const GoBack = () => {
  const router = useRouter();

  // Function to navigate to the previous page
  const closeAndReturn = () => {
    router.back(); // Navigates back to the previous page
  };

  return (
    <button onClick={closeAndReturn} className="bg-gray-200 py-2 px-4 rounded">
      Close
    </button>
  );
};

export default GoBack;
