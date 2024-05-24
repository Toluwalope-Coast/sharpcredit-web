import {
  BsEnvelope,
  BsGear,
  BsHouseDoor,
  BsKanban,
  BsListUl,
  BsQuestionCircle,
} from "react-icons/bs";
import { SideNavItemGroup } from "../types/type";

export const SIDENAV_ITEMS: SideNavItemGroup[] = [
  {
    title: "Dashboards",
    menuList: [
      {
        title: "Dashboard",
        path: "/dashboard",
        icon: <BsHouseDoor size={20} />,
      },
    ],
  },
  {
    title: "Manage",
    menuList: [
      {
        title: "Loans",
        path: "/dashboard/loans",
        icon: <BsKanban size={20} />,
        submenu: true,
        subMenuItems: [
          { title: "Loan History", path: "/dashboard/loans" },
          { title: "New Loan", path: "/dashboard/loans/get-a-loan" },
          { title: "Loan Requests", path: "/dashboard/loans/loan-requests" },
        ],
      },
      {
        title: "Savings",
        path: "/dashboard/savings",
        icon: <BsListUl size={20} />,
      },
      {
        title: "Feedbacks",
        path: "/dashboard/feedbacks",
        icon: <BsEnvelope size={20} />,
      },
    ],
  },
  {
    title: "Others",
    menuList: [
      {
        title: "Account",
        path: "/dashboard/account",
        icon: <BsGear size={20} />,
      },
      {
        title: "Help",
        path: "/help",
        icon: <BsQuestionCircle size={20} />,
      },
    ],
  },
];
