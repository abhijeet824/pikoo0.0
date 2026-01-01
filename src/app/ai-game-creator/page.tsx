// app/page.tsx (remove "use client"; if present)
import { Metadata } from "next";
import Template from "./template"; // or wherever you put it
import ProtectedRoute from "@/components/ProtectedRoute";
export const metadata: Metadata = {
  title:
    "AI Games Maker – Create Free Easy Games with our AI chatbot - Pikoo.ai",
  description:
    "Create AI games instantly with Pikoo’s free AI game creator. Use AI game generator tools to build, customize, and launch games easily - no coding required. just with prompts",
};

export default function Home() {
  return;

    <Template />;

}
