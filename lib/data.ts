export const headerData: iHeaderData = {
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/about-us", label: "About" },
    // { href: "/loans", label: "Loans" },
    { href: "/services", label: "Services" },
    { href: "/faq", label: "FAQs" },
    { href: "/contact", label: "Contact" },
  ],
  applyNowLink: "/register",
};

import { LucideIcon, Settings } from "lucide-react";

export interface ISidebarNavItem {
  title: string;
  path: string;
  icon?: LucideIcon; // Change the type to accept string names
  submenu?: boolean;
  subMenuItems?: ISidebarNavItem[];
}

export interface ISidebarMenuItemProps {
  item: ISidebarNavItem;
}

import {
  Banknote,
  CircleHelp,
  HandCoins,
  Home,
  MessageSquareMore,
  UsersRound,
} from "lucide-react";
import { iHeaderData, iStep } from "./types";

export const SIDEBARNAV_ITEMS: ISidebarNavItem[] = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: Home, // Use string "Home" instead of reference to the component Home
  },
  {
    title: "Loans",
    path: "/dashboard/loans",
    icon: Banknote, // Use string "Banknote" instead of reference to the component Banknote
    submenu: true,
    subMenuItems: [
      { title: "New Loan", path: "/dashboard/loans/get-a-loan" },
      { title: "Loan History", path: "/dashboard/loans" },
    ],
  },
  {
    title: "Loan Request",
    path: "/dashboard/loan-requests",
    icon: HandCoins, // Use string "HandCoins" instead of reference to the component HandCoins
  },
  {
    title: "Settings",
    path: "/dashboard/settings",
    icon: Settings, // Use string "CircleHelp" instead of reference to the component CircleHelp
  },
  {
    title: "Feedbacks",
    path: "/dashboard/feedback",
    icon: MessageSquareMore, // Use string "MessageSquareMore" instead of reference to the component MessageSquareMore
  },
  {
    title: "Help",
    path: "/dashboard/help",
    icon: CircleHelp, // Use string "CircleHelp" instead of reference to the component CircleHelp
  },
];

export const steps: iStep[] = [
  {
    id: "Step 1",
    name: "Personal Information",
    fields: ["phoneNumber", "bankCode", "accountNumber"],
  },
  {
    id: "Step 2",
    name: "Loan Application",
    fields: ["desiredAmount", "duration"],
  },
  { id: "Step 3", name: "Confirmation" },
];
