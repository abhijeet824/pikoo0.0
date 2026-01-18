"use client";

import Header from "@/components/Header";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaTiktok,
  FaFacebookF,
} from "react-icons/fa";

export default function NotFound() {

//  redirect('/ai-game-creator') 

  return (
    <>
      <Header />

      <section className="relative min-h-screen bg-white overflow-hidden flex items-center justify-center">
        {/* Background Image – subtle, centered */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <Image
            src="/hero-image-tall.png"
            alt="Pikoo AI Background"
            width={764}
            height={1028}
            className="w-[764px] h-auto"
          />
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center px-6 sm:px-8 max-w-4xl mx-auto">
          <div className="flex flex-col items-center space-y-8 sm:space-y-12">
            {/* Fun Image – using a retro/game-like one from the theme */}
            <Image
              src="/fig5.png" // Retro man icon from FAQ, fits the playful theme
              width={200}
              height={200}
              alt="404 Not Found"
              className="w-[150px] sm:w-[200px] h-auto"
            />

            {/* Headline */}
            <h1 className="text-black text-4xl sm:text-5xl lg:text-7xl font-medium leading-tight font-martian-mono">
              404 - Level Not Found
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-black/70 max-w-md mx-auto">
              Oops! This page seems to have vanished into the game void. Maybe
              it&apos;s hiding in one of your custom worlds? Let&apos;s get you
              back to creating epic games with Pikoo AI.
            </p>

            {/* CTA Button */}
            <Link
              href="/"
              className="inline-block px-8 py-4 bg-blue-500 text-white font-medium rounded-md hover:bg-blue-600 transition"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Footer – matching the theme */}
      <section className="pt-14 pb-10 lg:pb-18 bg-blue-500 w-full text-white">
        <div className="max-w-11/12 mx-auto px-6 sm:px-8 lg:px-10">
          <hr className="mt-10 border-white/40" />

          <div className="flex flex-col lg:flex-row items-center justify-between w-full mt-10 sm:mt-14 gap-6 lg:gap-0">
            <div className="flex justify-center lg:justify-start">
              <Image
                src="/logowhite.png"
                width={97}
                height={748}
                alt="Pikoo logo white"
                className="w-[90px] h-auto"
              />
            </div>

            <div>
              <nav className="hidden md:flex items-center space-x-10">
                {["Features", "What Pikoo can do", "FAQs"].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-white hover:text-gray-200 font-medium transition"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>
            <div>
              <nav className="hidden md:flex items-center space-x-12">
                {[
                  {
                    Icon: FaInstagram,
                    url: "https://www.instagram.com/pikoo.ai",
                  },
                  { Icon: FaTwitter, url: "https://x.com/PikooAi" },
                  { Icon: FaYoutube, url: "https://www.youtube.com/@PikooAI" },
                  {
                    Icon: FaTiktok,
                    url: "https://www.tiktok.com/@pikooai?lang=en",
                  },
                  {
                    Icon: FaFacebookF,
                    url: "https://www.facebook.com/pikooai",
                  },
                ].map(({ Icon, url }, i) => (
                  <a
                    key={i}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-gray-300 transition transform hover:scale-110"
                  >
                    <Icon size={26} />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}