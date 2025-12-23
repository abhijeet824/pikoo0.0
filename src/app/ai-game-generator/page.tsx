// app/page.tsx (remove "use client"; if present)
import { Metadata } from "next";
import Template from "./template"; // or wherever you put it

export const metadata: Metadata = {
  title: "AI Games Maker – Create Free Easy Games with AI - Pikoo.ai",
  description: "Create AI games instantly with Pikoo’s free AI game maker. Use AI game generator tools to build, customize, and launch games easily - no coding required.",
};

export default function Home() {
  return <Template />;
}