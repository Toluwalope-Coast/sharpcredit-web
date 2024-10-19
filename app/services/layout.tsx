// @/Services/layout.tsx
import { Metadata } from "next";
import ServicesPage from "./page";

export const metadata: Metadata = {
  title: "Services | Sharpcredit Limited",
  description: "Services to know more about our product.",
};

export default function Page() {
  return <ServicesPage />;
}
