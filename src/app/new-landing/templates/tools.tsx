"use client";

import Link from "next/link";
import {
  Sparkles,
  FileText,
  Gamepad2,
  ArrowRight,
} from "lucide-react";

type Tool = {
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
  href: string; // ✅ Added link
};

const TOOLS: Tool[] = [
  {
    title: "Hooks Finder",
    description:
      "Discover best hooks for your videos. Find patterns and optimize performance based on real world example videos.",
    icon: <Sparkles className="w-6 h-6 text-white" />,
    accent: "bg-violet-500",
    href: "/ai-hooks-finder", 
  },
  {
    title: "Game Design Doc Maker",
    description:
      "Create comprehensive game design documents. Structure your ideas into professional documentation.",
    icon: <FileText className="w-6 h-6 text-white" />,
    accent: "bg-blue-500",
    href: "/ai-game-designer",
    },
    {
        title: "Game Generator",
        description:
            "Create 2D playable games instantly from your ideas using our Text-To-Game AI.",
        icon: <Gamepad2 className="w-6 h-6 text-white" />,
        accent: "bg-orange-500",
        href: "/ai-game-creator",
    },
];

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <div className="group relative bg-white rounded-2xl border-2 border-black shadow-sm p-8 flex flex-col justify-between h-[360px] transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
      
      {/* Accent glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition">
        <div className={`w-full h-full ${tool.accent}`} />
      </div>

      <div>
        {/* Icon */}
        <div
          className={`w-14 h-14 rounded-xl flex items-center justify-center ${tool.accent} mb-6`}
        >
          {tool.icon}
        </div>

        <h3 className="text-xl font-bold mb-3 text-black">
          {tool.title}
        </h3>

        <p className="text-neutral-600 leading-relaxed">
          {tool.description}
        </p>
      </div>

      {/* ✅ Now it's a Link instead of button */}
      <Link
        href={tool.href}
        className="mt-6 inline-flex items-center cursor-pointer text-black gap-2 font-medium border-2 border-black rounded-lg px-5 py-2 transition-all hover:bg-black hover:text-white"
      >
        Try It Now
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

export default function ToolsSection() {
  return (
    <section className="py-28 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16 max-w-3xl">
          <h2 className="text-4xl md:text-5xl text-black font-bold leading-tight mb-4">
            Tools for Storytellers by Engineers
          </h2>

          <p className="text-lg text-neutral-600">
            We’re doing some of the smartest experiments in gaming AI and
            content creation technology. Check out the latest tools we built.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TOOLS.map((tool, index) => (
            <ToolCard key={index} tool={tool} />
          ))}
        </div>

      </div>
    </section>
  );
}
