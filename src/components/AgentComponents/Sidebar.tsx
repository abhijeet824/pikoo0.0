"use client";

import React from "react";
import Link from "next/link";
import {
  Gamepad2,
  Compass,
  Calendar,
  User,
  MessageSquarePlus,
  WandSparkles,
  Search,
} from "lucide-react";

type NavItem = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
};

const SIDEBAR_WIDTH = 205;
const HEADER_HEIGHT_PX = 64;

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <span className="w-6 h-6 flex items-center justify-center shrink-0">
      {children}
    </span>
  );
}

type SidebarProps = {
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
  createNewSession: () => void;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  filteredSessions: any[];
  activeSessionId: string | null;
  selectSession: (id: string) => void;
};

function SidebarItem({ item }: { item: NavItem }) {
  const base =
    "group w-full px-[10px] py-2 rounded-[6px] inline-flex items-center gap-[10px] transition bg-white hover:bg-[#404040]";

  const content = (
    <>
      {item.icon ? (
        <span className="w-6 h-6 flex items-center justify-center text-[#404040] group-hover:text-white shrink-0">
          {item.icon}
        </span>
      ) : (
        <span className="w-6 h-6 shrink-0" aria-hidden="true" />
      )}

      <span className="text-[#404040] text-[16px] font-normal leading-6 truncate group-hover:text-white">
        {item.label}
      </span>
    </>
  );

  if (item.onClick) {
    return (
      <button type="button" onClick={item.onClick} className={base}>
        {content}
      </button>
    );
  }

  return (
    <Link href={item.href || "#"} className={base}>
      {content}
    </Link>
  );
}

export default function Sidebar({
  mobileOpen,
  setMobileOpen,
  createNewSession,
  searchQuery,
  setSearchQuery,
  filteredSessions,
  activeSessionId,
  selectSession,
}: SidebarProps) {
  const TOP_ITEMS: NavItem[] = [
    {
      label: "New Chat",
      icon: (
        <IconBox>
          <MessageSquarePlus size={20} />
        </IconBox>
      ),
      onClick: createNewSession,
    },
    // {
    //   label: "Game Generator",
    //   href: "#",
    //   icon: (
    //     <IconBox>
    //       <Gamepad2 size={20} />
    //     </IconBox>
    //   ),
    // },
    // {
    //   label: "Content Creators",
    //   href: "#",
    //   icon: (
    //     <IconBox>
    //       <WandSparkles size={20} />
    //     </IconBox>
    //   ),
    // },
  ];

  const BOTTOM_ITEMS: NavItem[] = [
    // {
    //   label: "Explore",
    //   href: "#",
    //   icon: (
    //     <IconBox>
    //       <Compass size={20} />
    //     </IconBox>
    //   ),
    // },
    // {
    //   label: "Book a call",
    //   href: "#",
    //   icon: (
    //     <IconBox>
    //       <Calendar size={20} />
    //     </IconBox>
    //   ),
    // },
    // {
    //   label: "Profile",
    //   href: "#",
    //   icon: (
    //     <IconBox>
    //       <User size={20} />
    //     </IconBox>
    //   ),
    // },
  ];

  /* =========================
     DESKTOP SIDEBAR (UNCHANGED)
  ========================== */
  const DesktopSidebar = (
    <aside
      className="hidden lg:flex bg-white border-r border-black/10 sticky top-16"
      style={{
        width: SIDEBAR_WIDTH,
        height: `calc(100vh - ${HEADER_HEIGHT_PX}px)`,
      }}
    >
      <div className="w-full px-2 py-[10px] flex flex-col h-full">
        <div className="py-[10px] flex flex-col gap-[10px]">
          {TOP_ITEMS.map((item) => (
            <SidebarItem key={item.label} item={item} />
          ))}
        </div>

        <div className="mt-3 px-[2px]">
          <div className="mt-2">
            <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E5E5E5] bg-white focus-within:border-black transition-colors">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Chat History"
                className="w-full bg-transparent text-[16px] leading-5 text-[#737373] placeholder:text-[#737373] outline-none"
              />
              <Search
                size={20}
                strokeWidth={2}
                className="text-[#737373] flex-shrink-0"
              />
            </div>
          </div>
        </div>

        <div className="mt-3 px-[2px] flex flex-col gap-1 overflow-y-auto">
          {filteredSessions?.map((s) => {
            const isActive = s.id === activeSessionId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectSession(s.id)}
                className={[
                  "w-full text-left px-[10px] py-2 rounded-[6px] transition cursor-pointer",
                  isActive
                    ? "bg-black text-white"
                    : "bg-white text-[#404040] hover:bg-[#f5f5f5]",
                ].join(" ")}
              >
                <span className="truncate block text-[14px]">
                  {s.title || "New Game Project"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex-1" />

        <div className="pb-[10px] flex flex-col gap-[10px]">
          {BOTTOM_ITEMS.map((item) => (
            <SidebarItem key={item.label} item={item} />
          ))}
        </div>
      </div>
    </aside>
  );

  /* =========================
     MOBILE SIDEBAR (NEW)
  ========================== */
  const MobileSidebar = (
    <>
      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sliding Panel */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full bg-white border-r border-black/10 transform transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ width: SIDEBAR_WIDTH }}
      >
        <div className="w-full px-2 py-[10px] flex flex-col h-full mt-16">
          <div className="py-[10px] flex flex-col gap-[10px]">
            {TOP_ITEMS.map((item) => (
              <SidebarItem key={item.label} item={item} />
            ))}
          </div>

          <div className="mt-3 px-[2px]">
            <div className="mt-2">
              <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E5E5E5] bg-white">
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Chat History"
                  className="w-full bg-transparent text-[16px] leading-5 text-[#737373] placeholder:text-[#737373] outline-none"
                />
                <Search
                  size={20}
                  strokeWidth={2}
                  className="text-[#737373] flex-shrink-0"
                />
              </div>
            </div>
          </div>

          <div className="mt-3 px-[2px] flex flex-col gap-1 overflow-y-auto">
            {filteredSessions?.map((s) => {
              const isActive = s.id === activeSessionId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    selectSession(s.id);
                    setMobileOpen(false);
                  }}
                  className={[
                    "w-full text-left px-[10px] py-2 rounded-[6px] transition cursor-pointer",
                    isActive
                      ? "bg-black text-white"
                      : "bg-white text-[#404040] hover:bg-[#f5f5f5]",
                  ].join(" ")}
                >
                  <span className="truncate block text-[14px]">
                    {s.title || "New Game Project"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex-1" />

          <div className="pb-[10px] flex flex-col gap-[10px]">
            {BOTTOM_ITEMS.map((item) => (
              <SidebarItem key={item.label} item={item} />
            ))}
          </div>
        </div>
      </aside>
    </>
  );

  return (
    <>
      {DesktopSidebar}
      {MobileSidebar}
    </>
  );
}
