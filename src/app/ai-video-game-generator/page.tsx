// app/page.tsx (remove "use client"; if present)
import { Metadata } from "next";
import Template from "./template"; // or wherever you put it

export const metadata: Metadata = {
  title: "AI Video Game Maker – Free Video Game Creation with Pikoo",
  description: "Use Pikoo’s AI video game generator to turn ideas into playable games. A free video game maker for easy, fast, no-code video game creation.",
};

export default function Home() {
  return <Template />;
}