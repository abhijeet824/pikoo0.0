"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { LogOut } from "lucide-react";
import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation"; // ✅ Add usePathname
import { trackEvent } from "@/lib/mixpanel";

export default function UserMenu() {
  const router = useRouter();
  const pathname = usePathname(); // ✅ Get current path
  const { user, isAuthenticated, signOutUser } = useAuth();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  // ✅ Convert pathname to a readable page name
  const getPageName = (path: string): string => {
    if (path === "/") return "home";
    // Strips leading slash, replaces slashes with dashes
    // e.g. "/game-generator" → "game-generator"
    // e.g. "/dashboard/settings" → "dashboard-settings"
    return path.replace(/^\//, "").replace(/\//g, "-") || "home";
  };

  const openNow = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };

  const closeSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  if (!isAuthenticated) {
    return (
      <Link
        href="/login"
        onClick={() => {
          trackEvent("Sign Up Clicked", {
            from: getPageName(pathname), // ✅ Dynamic page name
          });
        }}
        className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-neutral-800 transition-colors"
      >
        Sign Up
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={closeSoon}
    >
      <button
        className="flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 px-3 py-2 rounded-lg transition-colors"
        type="button"
        onClick={() => setOpen((v) => !v)}
      >
        <div className="relative w-8 h-8 rounded-full overflow-hidden">
          <Image
            src={user?.photoURL || "/default-avatar.png"}
            alt="Profile Photo"
            fill
            className="object-cover"
            sizes="32px"
          />
        </div>
        <span className="text-sm font-medium text-neutral-700 max-w-[150px] truncate">
          {user?.displayName?.split(" ")[0] || user?.email || "User"}
        </span>
      </button>

      <div
        className={`absolute right-0 top-full z-50 pt-2 ${open ? "block" : "hidden"}`}
      >
        <div className="w-[200px] px-2 py-3 bg-white border border-neutral-200 shadow-xl rounded-xl flex flex-col gap-2">
          <div className="px-3 py-2 text-xs text-neutral-500 border-b border-neutral-200">
            {user?.email}
          </div>

          <button
            onClick={() =>{router.push("/me")
              trackEvent("My Profile Viewed");
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-neutral-700 hover:bg-[#404040] hover:text-white transition-colors duration-200 text-left"
          >
            My Profile
          </button>

          <button
            onClick={() => {
              trackEvent("Logout", {
                from: getPageName(pathname),
              });
              signOutUser();
              setOpen(false);
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-neutral-700 hover:bg-black hover:text-white transition-colors duration-200 text-left"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
