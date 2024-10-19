// @/About-us/layout.tsx
import { Metadata } from "next";
import AboutUsPage from "./page";

export const metadata: Metadata = {
  title: "About Us | Sharpcredit Limited",
  description: "About us to know more about our product.",
};

export default function Page() {
  return <AboutUsPage />;
}
