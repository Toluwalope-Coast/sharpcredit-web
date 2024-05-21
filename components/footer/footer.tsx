"use client";

import { disableNavWithFooter } from "@/utils/disableHeaderFooter";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Footer = () => {
  const path = usePathname();

  return (
    <>
      {!disableNavWithFooter.includes(path) && (
        <footer className="m-4 rounded-md bg-gradient-to-r from-orange-500 from-10% via-orange-600 via-20% to-red-700 to-90% dark:from-indigo-500 dark:from-10% dark:via-sky-500 dark:via-30% dark:to-emerald-500 dark:to-90%">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-8 md:py-16 px-8">
            <div>
              <div className="flex items-center pb-4">
                <Image
                  src="/assets/sharp_credit.webp"
                  alt="sharp credit loan brand logo"
                  width={100}
                  height={100}
                />
                <p className="leading-tight text-[20px] font-bold text-background">
                  Sharp <br />
                  Credit
                </p>
              </div>
              <p className="text-background text-[14px]">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
                dolores velit atque aliquam quibusdam impedit consectetur
                reiciendis, iusto consequatur maiores.
              </p>
            </div>
            <div>
              <p className="text-[16px] text-background font-bold pb-4">
                Quick Links
              </p>
              <ul className="text-[13px] text-background">
                <li className="cursor-pointer hover:translate-x-2 transition-all duration-300 ease-in-out w-20">
                  <Link href="/about-us">About</Link>
                </li>
                <li className="cursor-pointer hover:translate-x-2 transition-all duration-300 ease-in-out w-20">
                  <Link href="/services">Services</Link>
                </li>
                <li className="cursor-pointer hover:translate-x-2 transition-all duration-300 ease-in-out w-20">
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[16px] text-background font-bold pb-4">
                Products
              </p>
              <ul className="text-[13px] text-background">
                <li className="cursor-pointer hover:translate-x-2 transition-all duration-300 ease-in-out w-20">
                  Loans
                </li>
                <li className="cursor-pointer hover:translate-x-2 transition-all duration-300 ease-in-out w-32">
                  Financial Advisory
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[16px] text-background font-bold pb-4">
                NEWSLETTER
              </p>
              <div className="p-2 bg-background dark:bg-foreground rounded-sm md:w-[25vw]">
                <input
                  type="text"
                  placeholder="enter email..."
                  className="px-2 py-1 focus:outline-none bg-transparent dark:text-background"
                />
                <button
                  type="submit"
                  className="px-4 py-1 primary-button w-full dark:bg-[#348157]  text-background rounded-sm font-semibold"
                >
                  SUBMIT
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t text-background">
            <p className="text-xs">© 2024 SharpCredit. All rights reserved.</p>
            <div className="sm:ml-auto flex gap-4 sm:gap-6">
              <Link
                className="text-xs hover:underline underline-offset-4"
                href="#"
              >
                Terms of Service
              </Link>
              <Link
                className="text-xs hover:underline underline-offset-4"
                href="#"
              >
                Privacy
              </Link>
            </div>
          </div>
        </footer>
      )}
    </>
  );
};

export default Footer;
