"use client";

import { Profile } from "@/components/dashboard-ui/reusables/profile";
import Security from "@/components/dashboard-ui/reusables/security";
import React, { useState } from "react";

const SettingsPage = () => {
  const [selectedContent, setSelectedContent] = useState<
    "Profile" | "Security" | "Preferences"
  >("Profile");

  const handleButtonClick = (
    content: "Profile" | "Security" | "Preferences"
  ) => {
    setSelectedContent(content);
  };

  return (
    <section className="flex w-full h-[70vh] md:gap-10">
      <div className="w-[20vw] bg-red-100 mt-4">
        <div className="flex flex-col items-start p-2 justify-center gap-5">
          {/* Buttons */}
          {["Profile", "Security", "Preferences"].map((content) => (
            <button
              key={content}
              className={`inline-block p-2 text-base ${
                selectedContent === content ? "font-bold" : ""
              } ${
                selectedContent === content ? "border-r-3 border-red-500" : ""
              }`}
              onClick={() =>
                handleButtonClick(
                  content as "Profile" | "Security" | "Preferences"
                )
              }
            >
              <p>{content.charAt(0).toUpperCase() + content.slice(1)}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 mr-8 mt-4">
        {/* Render content based on selectedContent */}
        {selectedContent === "Profile" && <Profile />}
        {selectedContent === "Security" && <Security />}
        {selectedContent === "Preferences" && "Preferences"}
      </div>
    </section>
  );
};

export default SettingsPage;
