// @/components/BottomNav.tsx

import { BsHouseDoor } from "react-icons/bs";
import { GiTakeMyMoney } from "react-icons/gi";
import { IoGitPullRequest } from "react-icons/io5";
import { FaList } from "react-icons/fa";

export const BottomNav = () => {
  return (
    <div className="morphism absolute flex items-center justify-around bottom-0 right-0 w-full h-[8vh] sm:hidden">
      <div>
        <BsHouseDoor size={25} />
      </div>
      <div>
        <GiTakeMyMoney size={25} />
      </div>
      <div>
        <IoGitPullRequest size={25} />
      </div>
      <div>
        <FaList size={25} />
      </div>
    </div>
  );
};
