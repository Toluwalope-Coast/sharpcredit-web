// @/components/reusables/BottonNavigationComponent.tsx

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Reusable NavLink component
export const NavLink = ({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType; // Use React.ElementType to allow components with various props
  label: string;
}) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`flex flex-col items-center ${
        isActive
          ? "opacity-100 text-red-500 dark:text-green-500"
          : "opacity-75 text-black dark:text-white"
      }`}
    >
      <Icon size={22} /> {/* Icon now properly receives the size prop */}
      <span className="text-[8px]">{label}</span>
    </Link>
  );
};
