// app/components/Sidebar.tsx or components/Sidebar.tsx
"use client";

import Link from "next/link";
import {
  Plus,
  Gamepad2,
  Video,
  Clock,
  Compass,
  Calendar,
  User,
  MessageSquarePlus,
  WandSparkles,
  History,
} from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <span className="w-6 h-6 flex items-center justify-center text-[#404040]">
      {children}
    </span>
  );
}

const TOP_ITEMS: NavItem[] = [
  {
    label: "New Chat",
    href: "#",
    icon: (
      <IconBox>
        <MessageSquarePlus size={20} />
      </IconBox>
    ),
  },
  {
    label: "Game Generator",
    href: "#",
    icon: (
      <IconBox>
        <Gamepad2 size={20} />
      </IconBox>
    ),
  },
  {
    label: "Content Creators",
    href: "#",
    icon: (
      <IconBox>
        <WandSparkles size={20} />
      </IconBox>
    ),
  },
  {
    label: "Chat History",
    href: "#",
    icon: (
      <IconBox>
        <History size={20} />
      </IconBox>
    ),
  },
];

const BOTTOM_ITEMS: NavItem[] = [
  {
    label: "Explore",
    href: "#",
    icon: (
      <IconBox>
        <Compass size={20} />
      </IconBox>
    ),
  },
  {
    label: "Book a call",
    href: "#",
    icon: (
      <IconBox>
        <Calendar size={20} />
      </IconBox>
    ),
  },
  {
    label: "Profile",
    href: "#",
    icon: (
      <IconBox>
        <User size={20} />
      </IconBox>
    ),
  },
];

function SidebarItem({ item }: { item: NavItem }) {
  return (
    <Link
      href={item.href}
      className="w-[189px] px-[10px] py-2 rounded-[6px] inline-flex items-center gap-[10px] hover:bg-gray-100 transition"
    >
      {item.icon}
      <span className="text-[#404040] text-[16px] font-normal leading-6">
        {item.label}
      </span>
    </Link>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-[205px] h-[782px] px-2 py-[10px] border-r border-black/10 inline-flex flex-col justify-between items-start bg-white">
      {/* Top section */}
      <div className="self-stretch py-[10px] flex flex-col items-start gap-[10px]">
        {TOP_ITEMS.map((item) => (
          <SidebarItem key={item.label} item={item} />
        ))}
      </div>

      {/* Bottom section */}
      <div className="self-stretch flex flex-col items-start gap-[10px]">
        {BOTTOM_ITEMS.map((item) => (
          <SidebarItem key={item.label} item={item} />
        ))}
      </div>
    </aside>
  );
}
