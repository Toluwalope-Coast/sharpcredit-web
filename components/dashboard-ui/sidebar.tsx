import { SIDEBARNAV_ITEMS } from "@/lib/data";
import Image from "next/image";
import React from "react";
import { SidebarMenuItem } from "./sidebarMenuItems";
import ClassNames from "classnames";

export const Sidebar = ({ toggleCollapse }: { toggleCollapse: () => void }) => {
  const asideStyle = ClassNames(
    "fixed bg-[#ffe9e9] text-gray-900 z-[101] h-[95vh] shadow-lg shadow-gray-900/20 transition duration-300 ease-in-out w-[15rem] rounded-md m-4",
    {
      ["sm:w-[5.4rem] sm:left-0 left-[-100%]"]: toggleCollapse,
      ["w-[12rem]"]: toggleCollapse,
    }
  );

  return (
    <aside className={asideStyle}>
      <div className="flex relative items-center py-5 px-4">
        <Image
          src={"/assets/sharp_credit.webp"}
          alt="Sharp credit brand logo"
          className="min-h-fit"
          width={70}
          height={70}
        />
        {!toggleCollapse && (
          <h3 className="font-bold text-xl text-black min-w-max">
            Sharp Credit
            <br />
            Loans
          </h3>
        )}
      </div>

      <nav className="flex flex-col gap-2 transition duration-200 ease-in-out">
        <div className="flex flex-col gap-2 px-4 text-black">
          {SIDEBARNAV_ITEMS.map((item) => (
            <SidebarMenuItem
              key={item.title}
              item={item}
              toggleCollapse={toggleCollapse}
            />
          ))}
        </div>
      </nav>
    </aside>
  );
};
