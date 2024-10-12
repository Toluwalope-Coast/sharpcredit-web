"use client";

import Link from "next/link";
import Image from "next/image";
import { ModeToggle } from "@/utils/modeToggler";
import { Button } from "@/components/ui/button";
import { headerData } from "@/lib/data";
import { ArrowRight, Menu, X } from "lucide-react";
import { disableNavWithFooter } from "@/utils/disableHeaderFooter";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { deleteTokenFromCookies, getTokenFromCookies } from "@/lib/cookies";

// Header link component
const HeaderLink = ({
  href,
  label,
  isActive,
  scrolled,
}: {
  href: string;
  label: string;
  isActive: boolean;
  scrolled: boolean;
}) => (
  <Link
    href={href}
    className={`text-[16px] md:text-sm hover:font-extrabold border-0 pb-2 transition-all ease-in-out ${
      isActive ? "border-b-2 border-white" : ""
    } ${scrolled ? "text-red-500" : "text-white"} dark:text-white`}
  >
    {label}
  </Link>
);

const navVariants = {
  open: { opacity: 1, x: 0 },
  closed: { opacity: 0, x: "-100%" },
};

const overlayVariants = {
  open: { opacity: 0.7, display: "block" },
  closed: { opacity: 0, transitionEnd: { display: "none" } },
};

// Header component
export default function Header() {
  const { navLinks, applyNowLink } = headerData;
  const path = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null); // Initially null to indicate loading state

  useEffect(() => {
    // Handle scroll for background effect
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    // Check if the user is logged in by checking for a token in cookies
    const checkLoginStatus = () => {
      const token = getTokenFromCookies(); // Retrieve the token from cookies
      setIsLoggedIn(!!token); // Set isLoggedIn based on the presence of the token
    };

    checkLoginStatus();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogout = () => {
    // Remove the token from cookies and update state
    deleteTokenFromCookies();
    setIsLoggedIn(false);
  };

  return (
    <div>
      {!disableNavWithFooter.includes(path) && (
        <header
          className={`container z-[990] max-w-full fixed flex items-center justify-between h-16 px-8 w-screen transition-all duration-300 ${
            scrolled
              ? "morphism rounded-none bg-opacity-90 backdrop-blur-3xl"
              : "bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center">
            <Image
              src="/assets/sharp_credit.webp"
              alt="sharp credit brand logo"
              width={50}
              height={50}
            />
            <span className="text-[22px] font-semibold leading-none text-white">
              SharpCredit
            </span>
          </Link>
          <nav className="hidden space-x-7 lg:flex text-[18px]">
            {navLinks.map((link, index) => (
              <HeaderLink
                key={index}
                {...link}
                isActive={path === link.href}
                scrolled={scrolled}
              />
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {isLoggedIn === null ? (
              <Button className="hidden md:inline-flex" variant="outline">
                Loading...
              </Button>
            ) : isLoggedIn ? (
              <div className="space-x-2">
                <Link
                  href="/dashboard"
                  className="hidden items-center h-9 px-4 py-2 text-sm font-medium bg-gradient-to-r from-orange-500 from-10% via-orange-600 via-20% to-red-700 to-90% dark:from-indigo-500 dark:from-10% dark:via-sky-500 dark:via-30% dark:to-emerald-500 dark:to-90% text-white focus:ring-offset-2 lg:inline-flex rounded-md"
                >
                  Dashboard <ArrowRight size={20} />
                </Link>
                <Button
                  className="hidden lg:inline-flex h-9"
                  variant="outline"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Link
                href={applyNowLink}
                className="hidden items-center h-9 px-4 py-2 text-sm font-medium bg-gradient-to-r from-orange-500 from-10% via-orange-600 via-20% to-red-700 to-90% dark:from-indigo-500 dark:from-10% dark:via-sky-500 dark:via-30% dark:to-emerald-500 dark:to-90% text-white focus:ring-offset-2 lg:inline-flex rounded-md"
              >
                Get Started <ArrowRight size={20} />
              </Link>
            )}

            <ModeToggle />
            <Button
              className="lg:hidden border-0"
              size="icon"
              variant="outline"
              onClick={() => setIsOpen((isOpen) => !isOpen)}
            >
              <span className="sr-only">Toggle navigation</span>
              <Menu size={24} />
            </Button>
          </div>
          <motion.div
            initial={false}
            animate={isOpen ? "open" : "closed"}
            variants={overlayVariants}
            className="fixed top-0 left-0 z-[1099] w-full h-full bg-black"
          />
          <motion.nav
            initial={false}
            animate={isOpen ? "open" : "closed"}
            variants={navVariants}
            className="fixed top-0 left-0 z-[1100] w-[80vw] h-full bg-gray-300 dark:bg-gray-700 dark:bg-opacity-20 dark:backdrop-blur-md bg-opacity-[0.95] backdrop-blur-3xl lg:hidden"
          >
            <div className="flex flex-col p-12 pr-32 h-full w-48 space-y-4 text-red-500 dark:text-white">
              {navLinks.map((link, index) => (
                <HeaderLink
                  key={index}
                  {...link}
                  isActive={path === link.href}
                  scrolled={scrolled}
                />
              ))}
              {isLoggedIn ? (
                <Link
                  href="/dashboard"
                  className="flex items-center w-32 px-4 py-3 text-sm font-medium bg-gradient-to-r from-orange-500 from-10% via-orange-600 via-20% to-red-700 to-90% dark:from-indigo-500 dark:from-10% dark:via-sky-500 dark:via-30% dark:to-emerald-500 dark:to-90% text-white focus:ring-offset-2 rounded-md"
                >
                  Dashboard <ArrowRight size={20} />
                </Link>
              ) : (
                <Link
                  href={applyNowLink}
                  className="flex items-center w-32 px-4 py-3 text-sm font-medium bg-gradient-to-r from-orange-500 from-10% via-orange-600 via-20% to-red-700 to-90% dark:from-indigo-500 dark:from-10% dark:via-sky-500 dark:via-30% dark:to-emerald-500 dark:to-90% text-white focus:ring-offset-2 rounded-md"
                >
                  Get Started <ArrowRight size={20} />
                </Link>
              )}
              {isLoggedIn ? (
                <Link
                  href="/"
                  className="flex items-center w-32 px-4 py-3 text-sm font-bold bg-gradient-to-r from-orange-500 from-10% via-orange-600 via-20% to-red-700 to-90% dark:from-indigo-500 dark:from-10% dark:via-sky-500 dark:via-30% dark:to-emerald-500 dark:to-90% text-white focus:ring-offset-2 rounded-md"
                >
                  Logout <ArrowRight size={20} />
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center w-32 px-4 py-3 text-sm font-bold bg-white shadow-lg text-red-500 focus:ring-offset-2 rounded-md"
                >
                  Login <ArrowRight size={20} />
                </Link>
              )}
            </div>
            {isOpen && (
              <X
                size={28}
                className="absolute z-[10005] top-10 right-8 text-white"
                onClick={() => setIsOpen(false)}
              />
            )}
          </motion.nav>
        </header>
      )}
    </div>
  );
}
