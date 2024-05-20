"use client";

import { ISidebarNavItem } from "@/lib/data";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface SidebarMenuItemProps {
  item: ISidebarNavItem;
  toggleCollapse: () => void; // Adjust the prop type to accept a function
}

export const SidebarMenuItem = ({
  item,
  toggleCollapse,
}: SidebarMenuItemProps) => {
  const linkStyle =
    "flex item-center min-h-[40px] h-full text-white bg-gray-300 rounded-full hover:font-extrabold py-2 px-4 hover:text-black";
  const activeLinkStyle =
    "rounded-full text-white font-extrabold bg-red-500 py-2";
  const ddLinkStyle = linkStyle;
  const navMenuDropdownItem =
    "text-gray-700 py-1 px-4 hover:text-black hover:font-bold transition duration-200";

  const pathName = usePathname();
  const [subMenuOpen, setSubMenuOpen] = useState(false);
  const toggleSubMenu = () => {
    setSubMenuOpen(!subMenuOpen);
  };

  const handleLinkClick = () => {
    if (item.submenu) {
      toggleSubMenu(); // Toggle submenu if present
    } else {
      toggleCollapse(); // Toggle collapse state if not a submenu
    }
  };

  return (
    <>
      {item.submenu ? (
        <div className="rounded-md min-w-[18px]">
          <a
            className={`${ddLinkStyle} ${
              pathName.includes(item.path) ? activeLinkStyle : ""
            } `}
            onClick={toggleSubMenu}
          >
            {item.icon && <item.icon />}{" "}
            {/* Wrap icon in a div and conditionally render it */}
            {!toggleCollapse && (
              <div className="flex items-center justify-between w-full">
                <span className="ml-3 text-base leading-6 cursor-pointer">
                  {item.title}
                </span>
                <ChevronRight
                  className={`${
                    subMenuOpen ? "rotate-90" : ""
                  } ml-auto stroke-2`}
                  size={15}
                />
              </div>
            )}
          </a>
          {subMenuOpen && !toggleCollapse && (
            <div className="border-l-4 border-red-500">
              <div className="grid gap-y-2 px-10 py-2 leading-5">
                {item.subMenuItems &&
                  item.subMenuItems.map((subItem, index) => {
                    // Check if item.subMenuItems is defined
                    return (
                      <Link
                        key={index}
                        href={subItem.path}
                        className={`${navMenuDropdownItem} ${
                          subItem.path === pathName
                            ? "bg-red-500 rounded-full py-2 text-white font-semibold hover:text-extrabold hover:text-gray-300"
                            : ""
                        }`}
                      >
                        <span>{subItem.title}</span>
                      </Link>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <Link
          href={item.path}
          className={`flex item-center min-h-[40px] h-full text-gray-700 py-2 px-4 hover:text-black hover:font-extrabold ${
            item.path === pathName ? activeLinkStyle : ""
          }`}
          onClick={handleLinkClick}
        >
          {item.icon && <item.icon />}{" "}
          {/* Wrap icon in a div and conditionally render it */}
          {!toggleCollapse && (
            <span className="ml-3 text-base leading-6 text-gray-700 transition-all duration-200 ease-in-out">
              {item.title}
            </span>
          )}
        </Link>
      )}
    </>
  );
};
