import classNames from "classnames";
import { Menu } from "lucide-react";
import React, { Dispatch, SetStateAction } from "react";

export const Header = ({
  toggleCollapse,
  setToggleCollapse,
}: {
  toggleCollapse: boolean;
  setToggleCollapse: Dispatch<SetStateAction<boolean>>;
}) => {
  const sideBardToggle = () => {
    setToggleCollapse(!toggleCollapse);
  };

  const headerStyle = classNames(
    "fixed w-full z-[100] px-4 shadow-sm shadow-slate-500/40 pl-[20rem] h-16 ml-8 mr-4 mt-4",
    {
      "sm:pl-[18rem]": !toggleCollapse,
      "sm:pl-[5.6rem]": toggleCollapse,
    }
  );

  return (
    <header className={headerStyle}>
      <div className="flex items-center justify-between h-16">
        <button
          onClick={sideBardToggle}
          className="order-2 text-gray-900 ml-3 rounded-md h-[30px]"
        >
          <Menu />
        </button>
        <div className="order-1 sm:order-2 h-10 w-10 rounded-full bg-[#fff] flex items-center justify-center text-center cursor-pointer">
          <span className="font-semibold text-sm">SC</span>
        </div>
      </div>
    </header>
  );
};
