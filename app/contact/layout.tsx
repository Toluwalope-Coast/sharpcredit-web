// @/contact-us/layout.tsx
import { Metadata } from "next";
import ContactUsPage from "./page";

export const metadata: Metadata = {
  title: "Contact Us | Sharpcredit Limited",
  description:
    "Get in touch with Sharpcredit Limited for any inquiries, support, or assistance. Our team is here to help you with all your questions related to our services.",
  keywords: [
    "Sharpcredit",
    "contact us",
    "customer support",
    "financial services",
    "loan services",
    "contact information",
    "get in touch",
  ],
  openGraph: {
    title: "Contact Us | Sharpcredit Limited",
    description:
      "Reach out to Sharpcredit Limited for assistance or inquiries about our financial products and services.",
    url: "https://www.sharpcreditng.com/contact-us",
    images: [
      {
        url: "/assets/contact-us.webp",
        width: 1200,
        height: 600,
        alt: "Sharpcredit Contact Us",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Sharpcredit Limited",
    description:
      "Need help with our products or services? Contact Sharpcredit Limited today.",
    images: ["/assets/contact-us.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <ContactUsPage />;
}
