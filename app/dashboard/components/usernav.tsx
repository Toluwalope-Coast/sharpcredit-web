"use client";
import { useState, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import Link from "next/link";
import { useHandleLogout } from "@/lib/handleLogout";
import { getSingleApiRequest } from "@/lib/apiRequest";
import { getTokenFromCookies } from "@/lib/cookies";
import LogoutModal from "./reusables/LogoutModal";

export function UserNav() {
  const [userData, setUserData] = useState<{
    first_name: string;
    last_name: string;
    email: string;
    profile_image_url?: string | null;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const token = getTokenFromCookies();
  const {
    handleLogout,
    isUnmounted,
    isModalVisible,
    confirmLogout,
    cancelLogout,
  } = useHandleLogout();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (token) {
          const data = await getSingleApiRequest("/api/borrowers_me/");
          setUserData(data);
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [token]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error || !userData) {
    return <p>Error loading user data</p>;
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="border-black dark:border-white border h-8 w-8">
              {/* Check if profile_image exists, otherwise fallback to initials */}
              {userData.profile_image_url ? (
                <AvatarImage
                  src={userData.profile_image_url} // Display uploaded image
                  alt="Profile Picture"
                  className="w-10"
                />
              ) : (
                <AvatarFallback>
                  {userData.first_name[0]}
                  {userData.last_name[0]}
                </AvatarFallback>
              )}
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-52 z-[99998]">
          <DropdownMenuLabel>
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">
                {userData.first_name} {userData.last_name}
              </p>
              <p className="text-xs leading-none text-muted-foreground">
                {userData.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <Link href="/dashboard/profile">
              <DropdownMenuItem>
                Profile
                <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
              </DropdownMenuItem>
            </Link>
            <Link href="/dashboard/settings">
              <DropdownMenuItem>
                Settings
                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
              </DropdownMenuItem>
            </Link>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Logout confirmation modal */}
      <LogoutModal
        isVisible={isModalVisible}
        onConfirm={confirmLogout} // Confirm the logout
        onCancel={cancelLogout} // Cancel the logout
      />
    </>
  );
}
