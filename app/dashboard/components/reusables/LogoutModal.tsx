// @/dashboard/components/LogoutModal.tsx

import React from "react";

interface LogoutModalProps {
  isVisible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// Modal component for logout confirmation
const LogoutModal: React.FC<LogoutModalProps> = ({
  isVisible,
  onConfirm,
  onCancel,
}) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-md shadow-md text-center">
        <p className="text-lg font-bold mb-4 text-black dark:text-white">
          Are you sure you want to log out?
        </p>
        <div className="flex justify-center gap-4">
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
            onClick={onConfirm}
          >
            Yes, Logout
          </button>
          <button
            className="bg-gray-300 text-black px-4 py-2 rounded-md hover:bg-gray-400"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
