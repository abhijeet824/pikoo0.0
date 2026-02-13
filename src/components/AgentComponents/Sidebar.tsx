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
  createNewSession: () => void;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  sessions: any[];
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

  return (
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

        {/* Chat History header (LEFT aligned) + search (VISIBLE text) */}
        <div className="mt-3 px-[2px]">
          <div className="w-full px-[10px] py-2">
            <span className="text-[#404040] text-[16px] font-normal leading-6">
              Chat History
            </span>
          </div>

          <div className="mt-2">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chats..."
              className="w-full px-3 py-2 rounded-md border border-black/10 text-sm outline-none focus:border-black bg-white text-[#404040] placeholder:text-[#9a9a9a]"
            />
          </div>
        </div>

        {/* Sessions list */}
        <div className="mt-3 px-[2px] flex flex-col gap-1 overflow-y-auto">
          {filteredSessions?.map((s) => {
            const isActive = s.id === activeSessionId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectSession(s.id)}
                className={[
                  "w-full text-left px-[10px] py-2 rounded-[6px] transition",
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
}
