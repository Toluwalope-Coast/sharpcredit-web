"use client";
import { useState, useEffect } from "react";
import classNames from "classnames";
import { BsList } from "react-icons/bs";
import { UserNav } from "./usernav";
import { ThemeSwitcher } from "../../../utils/theme-switcher";
import { useSideBarToggle } from "../hooks/use-sidebar-toggle";
import { ModeToggle } from "@/utils/modeToggler";
import { getSingleApiRequest } from "@/lib/actions"; // Importing the getSingleApiRequest function

export default function Header() {
  const { toggleCollapse, invokeToggleCollapse } = useSideBarToggle();
  const [borrower, setBorrower] = useState<{
    first_name: string;
    last_name: string;
  } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBorrowerData = async () => {
      try {
        const response = await getSingleApiRequest<{
          first_name: string;
          last_name: string;
        }>(`${process.env.NEXT_PUBLIC_API_URL}/api/borrowers_me/`);
        setBorrower(response.data);
      } catch (err) {
        setError("Failed to fetch borrower data");
      } finally {
        setLoading(false);
      }
    };

    fetchBorrowerData();
  }, []);

  const sidebarToggle = () => {
    invokeToggleCollapse();
  };

  const headerStyle = classNames("bg-sidebar fixed w-full z-[99997] px-4", {
    ["sm:pl-[16rem]"]: !toggleCollapse,
    ["sm:pl-[5.6rem]"]: toggleCollapse,
  });

  return (
    <header className={headerStyle}>
      <div className="h-16 flex items-center justify-between">
        <button
          onClick={sidebarToggle}
          className="order-2 sm:order-1 shrink-btn float-right bg-sidebar-muted text-sidebar-muted-foreground hover:bg-foreground hover:text-background rounded-md ml-4 w-[30px] h-[30px] flex items-center justify-center shadow-md shadow-black/10  transition duration-300 ease-in-out z-[999999] relative"
        >
          <BsList />
        </button>

        <div className="flex items-center justify-between sm:order-2 order-1">
          {loading ? (
            <div className="h-10 w-10 rounded-full bg-sidebar-muted flex items-center justify-center text-center">
              Loading...
            </div>
          ) : error ? (
            <div className="h-10 w-10 rounded-full bg-sidebar-muted flex items-center justify-center text-center">
              Error
            </div>
          ) : (
            <div className="h-10 w-10 rounded-full bg-sidebar-muted flex items-center justify-center text-center">
              {borrower && `${borrower.first_name} ${borrower.last_name}`}
              <UserNav />
            </div>
          )}
          <div className="p-2">
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
