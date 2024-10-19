// @/faqs/layout.tsx
import { Metadata } from "next";
import FaqsPage from "./page";

export const metadata: Metadata = {
  title: "FAQs | Sharpcredit Limited",
  description: "FAQs to know more about our loans.",
};

export default function Page() {
  return <FaqsPage />;
}
