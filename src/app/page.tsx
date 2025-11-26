"use client";

import Header from "@/components/Header";
import Image from "next/image";
import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaTiktok,
  FaFacebookF,
} from "react-icons/fa";
export default function Home() {
  return (
    <>
      <Header />

      <section className="relative min-h-screen bg-white overflow-hidden">
        {/* Image layer – centered, behind content */}
        <div className="hidden lg:flex absolute inset-0 items-start justify-center pointer-events-none pt-32">
          <Image
            src="/hero-image-tall.png"
            alt="Pikoo AI"
            width={764}
            height={1028}
            className="w-[764px] h-auto"
          />
        </div>

        {/* Hero Section */}
        <div className="relative max-w-11/12 mx-auto px-6 sm:px-8 pt-28 sm:pt-32 lg:pt-[345px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Headline */}
            <div className="lg:col-span-9 relative z-10">
              <div className="max-w-6xl mix-blend-difference">
                <h1 className="text-black text-4xl sm:text-5xl lg:text-[100px] font-medium leading-tight">
                  Create Games
                  <br />
                  With Your
                  <br />
                  Friends in
                  <br />
                  Seconds
                </h1>

                <p className="mt-8 sm:mt-12 lg:mt-28 text-base sm:text-lg text-white mix-blend-difference font-medium leading-relaxed max-w-sm">
                  Turn your wild ideas into real playable games. Add your
                  friends as characters using Pikoo AI’s magic.
                </p>
              </div>
            </div>

            {/* Right: Stats + card */}
            <div className="lg:col-span-3 flex flex-col justify-end space-y-10 lg:space-y-20 relative z-10 mt-10 lg:mt-0">
              <div className="flex items-center gap-4">
                <p className="text-xs sm:text-sm flex font-martian-mono text-black/60 uppercase tracking-wider">
                  <span className="text-3xl sm:text-5xl lg:text-6xl font-bold">
                    20K+
                  </span>{" "}
                  <span className="ml-2">creators already building</span>
                </p>
              </div>

              <Image
                src="/heroimg1.png"
                width={400}
                height={300}
                alt="Create games with friends"
                className="w-full max-w-[400px] h-auto"
              />

              <div>
                <h3 className="text-2xl sm:text-3xl lg:text-3xl text-black font-martian-mono">
                  In addition to fast game creation
                </h3>
                <p className="text-sm sm:text-base text-black/60 mt-3">
                  Pikoo empowers anyone to customize worlds, add characters, and
                  create unique stories. No coding, no rules — just creativity
                  turned into a real game.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 lg:py-48 bg-white">
        <div className="max-w-11/12 mx-auto px-6 sm:px-8 lg:px-16">
          <h2 className="text-center text-3xl sm:text-4xl lg:text-7xl tracking-tighter mb-14 sm:mb-20 lg:mb-32 font-martian-mono text-black">
            Creating with Pikoo is easy
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
            {/* Left Column */}
            <div className="space-y-12 lg:space-y-16 text-center">
              <div className="flex flex-col md:items-start items-center justify-start ">
                <Image
                  src="/feature1.png"
                  width={230}
                  height={268}
                  alt="Describe your game"
                  className="w-full max-w-[230px] h-auto"
                />
                <h3 className="mt-6 sm:mt-8 text-2xl sm:text-3xl lg:text-4xl text-black font-martian-mono text-left font-bold">
                  Describe Your Game
                </h3>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg text-black/70 md:text-left text-center">
                  Type any idea you want — from “a ghost chasing my friends in
                  school” to “a racing game on Mars.” Pikoo turns your text into
                  a real playable game.
                </p>
              </div>
              <div className="flex flex-col md:items-start items-center justify-start ">
                <Image
                  src="/feature3.png"
                  width={230}
                  height={268}
                  alt="Add your friends as Characters"
                  className="w-full max-w-[230px] h-auto"
                />
                <h3 className="mt-6 sm:mt-8 text-2xl sm:text-3xl lg:text-4xl text-black font-martian-mono md:text-left text-center font-bold">
                  Add Your Friends as Characters
                </h3>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg text-black/70 md:text-left text-center">
                  Upload photos of your friends and Pikoo instantly converts
                  them into funny, cute, or heroic game avatars.
                </p>
              </div>
            </div>

            {/* Center Big Message */}
            <div className="flex flex-col items-center justify-center text-center lg:scale-110 mt-10 lg:mt-0">
              <Image
                src="/feature5.png"
                alt="Retro Boxman"
                width={527}
                height={748}
                className="mb-8 w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[527px] h-auto"
              />
            </div>

            {/* Right Column */}
            <div className="space-y-12 lg:space-y-16 text-center flex-col justify-between mt-10 lg:mt-0">
              <div className="flex flex-col md:items-start items-center justify-start ">
                <Image
                  src="/feature2.png"
                  width={230}
                  height={268}
                  alt="Edit & personalize"
                  className="w-full max-w-[230px] h-auto"
                />
                <h3 className="mt-6 sm:mt-8 text-2xl sm:text-3xl lg:text-4xl text-black font-martian-mono text-left font-bold">
                  Edit & Personalize
                </h3>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg text-black/70 md:text-left text-center">
                  Move objects, change levels, tweak characters, add power-ups —
                  no coding needed. Make the game truly yours.
                </p>
              </div>
              <div className="flex flex-col md:items-start items-center justify-start ">
                <Image
                  src="/feature4.png"
                  width={230}
                  height={268}
                  alt="Share the game"
                  className="w-full max-w-[230px] h-auto"
                />
                <h3 className="mt-6 sm:mt-8 text-2xl sm:text-3xl lg:text-4xl text-black font-martian-mono text-left font-bold">
                  Share the Game
                </h3>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg text-black/70 md:text-left text-center">
                  Send your game to your group chat, challenge your squad, and
                  see who scores the highest. More plays = more creator credits
                  for you!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Can Make Section */}
      <section className="pb-20 sm:pb-32 lg:pb-48 bg-white w-full h-full">
        <div className="max-w-11/12 mx-auto px-6 sm:px-8 lg:px-16">
          <h2 className="text-center text-3xl sm:text-4xl lg:text-7xl leading-tight mb-10 sm:mb-14 lg:mb-20 text-black font-medium">
            What You Can Make <br /> With Pikoo
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
            {/* Left Column */}
            <div className="space-y-4 flex flex-col items-center lg:items-end justify-end w-full h-full">
              <div className="flex flex-col items-center lg:items-end justify-end w-full">
                <Image
                  src="/fig2.png"
                  width={200}
                  height={200}
                  alt="Game example 1"
                  className="w-full max-w-[200px] h-auto"
                />
              </div>

              <div className="flex flex-col items-center lg:items-end justify-end w-full">
                <Image
                  src="/fig3.png"
                  width={422}
                  height={422}
                  alt="Game example 2"
                  className="w-full max-w-[422px] h-auto"
                />
              </div>
            </div>

            {/* Center Big Message */}
            <div className="flex flex-col items-center justify-between text-center lg:scale-110 text-black mt-10 lg:mt-0">
              <div className="pt-10 sm:pt-20 lg:pt-40">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium pb-6 sm:pb-10">
                  Adventure Games
                </h2>
                <p className="text-sm sm:text-base max-w-md mx-auto">
                  Create a story, add your friends as characters, and explore a
                  world generated from your ideas.
                </p>
                <div className="flex items-center justify-center my-6 sm:my-8">
                  <Image
                    src="/arrows.png"
                    width={100}
                    height={100}
                    alt="Arrows"
                    className="w-[70px] sm:w-[90px] lg:w-[100px] h-auto"
                  />
                </div>

                <div className="hidden  items-center justify-center space-x-4">
                  <button>
                    <Image
                      src="/downloadand.png"
                      alt="Install for Android"
                      width={226}
                      height={60}
                      className="w-[180px] lg:w-[226px] h-auto rounded-lg pointer"
                    />
                  </button>
                  <button>
                    <Image
                      src="/downloadios.png"
                      alt="Install for iOS"
                      width={226}
                      height={60}
                      className="w-[180px] lg:w-[226px] h-auto rounded-lg pointer "
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-16 text-center flex-col justify-between mt-10 lg:mt-0">
              <div className="flex flex-col items-center lg:items-start justify-between">
                <Image
                  src="/fig4.png"
                  width={422}
                  height={670}
                  alt="Game example 3"
                  className="w-full max-w-[422px] h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 sm:py-32 bg-white w-full h-full text-black">
        <div className="max-w-11/12 mx-auto px-6 sm:px-8 lg:px-16">
          <div className="flex flex-col gap-6 sm:gap-8 items-center justify-center">
            <div>
              <Image
                src="/fig5.png"
                width={200}
                height={200}
                alt="FAQ retro man can Cheers Icon"
                className="mr-0 sm:mr-2 w-[120px] sm:w-40 lg:w-[200px] h-auto mx-auto"
              />
            </div>
            <div>
              <h2 className="text-black text-3xl sm:text-4xl lg:text-7xl text-center font-medium leading-tight">
                Frequently asked <br /> questions
              </h2>
            </div>
          </div>

          <div className="flex flex-col-reverse lg:flex-row items-center justify-between mt-10 sm:mt-14 gap-10 lg:gap-16">
            <div className="space-y-4 sm:space-y-6 flex flex-col items-start justify-start w-full max-w-md">
              <hr className="border-gray-300 w-full" />
              <div className="flex items-center space-x-2 text-sm sm:text-base">
                <span>01:</span>
                <p>How does Pikoo create a game from text?</p>
              </div>
              <hr className="border-gray-300 w-full" />
              <div className="flex items-center space-x-2 text-sm sm:text-base">
                <span>02:</span>
                <p>Can I add my friends into the game?</p>
              </div>
              <hr className="border-gray-300 w-full" />
              <div className="flex items-center space-x-2 text-sm sm:text-base">
                <span>03:</span>
                <p>Do I need coding or game experience?</p>
              </div>
              <hr className="border-gray-300 w-full" />
              <div className="flex items-center space-x-2 text-sm sm:text-base">
                <span>04:</span>
                <p>Can I edit the game Pikoo creates?</p>
              </div>
              <hr className="border-gray-300 w-full" />
            </div>

            <div className="flex justify-center">
              <Image
                src="/fig6.png"
                width={527}
                height={748}
                alt="Child playing on mobile instead of studying"
                className="w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[527px] h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA / Footer Section */}
      <section className="pt-14 pb-10 lg:pb-18 bg-blue-500 w-full text-white">
        <div className="max-w-11/12 mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-0">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl sm:text-5xl lg:text-8xl leading-tight">
                Let the <br />
                creativity begin!
              </h2>
            </div>
            <div className="flex justify-center">
              <Image
                src="/fig7.png"
                width={527}
                height={748}
                alt="Mobile man"
                className="w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[527px] h-auto"
              />
            </div>
          </div>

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
