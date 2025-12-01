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
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    id: "01",
    question: "How does Pikoo create a game from text?",
    answer:
      "Pikoo uses a sophisticated AI game generator from a text model. When you describe your game, the AI processes the language, determines the genre, characters, and rules, and then instantly generates the game code and assets.",
  },
  {
    id: "02",
    question: "Do I need any coding or game experience?",
    answer:
      "Absolutely not! Pikoo is designed to be a no-code, game generating AI tool. You only need to type your idea. You can then edit and personalize the game with simple drag-and-drop tools.",
  },
  {
    id: "03",
    question: "Is this truly a free tool?",
    answer:
      "Yes! You can absolutely make your own game for free. We offer a powerful AI game generator for free so you can create and share games without cost.",
  },
  {
    id: "04",
    question: "Can I edit the game that Pikoo creates?",
    answer:
      "Yes. While the initial creation is done via our text to game tool, you have complete control to modify environments, characters, and game logic after generation. This ensures the AI generated game is precisely what you envisioned.",
  },
  {
    id: "05",
    question: "What kind of games can I make?",
    answer:
      "Our AI game generator from a text is a free tool that is also versatile. You can create adventure games, simple racers, platformers, and more. The possibilities are limited only by your imagination!",
  },
];

export default function Home() {
  const [openId, setOpenId] = useState<string | null>("01"); // optional: open first by default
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
                  Your Ultimate
                  <br />
                  AI Game
                  <br />
                  Generator
                  <br />
                  From Text
                </h1>

                <p className="mt-8 sm:mt-12 lg:mt-28 text-base sm:text-lg text-black mix-blend-difference font-medium leading-relaxed max-w-sm">
                  Turn your wild ideas into a playable AI generated game
                  instantly. Make Your Own Game for Free with the world’s best
                  AI Game Generator!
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
                  <span className="ml-2">
                    creators are already building with Pikoo AI.{" "}
                  </span>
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
                  Our platform is the fastest way to turn a simple concept into
                  a finished game, leveraging the best gaming AI technology
                  available. Start Creating Now - It’s the easiest text-to-game
                  AI & free of cost platform!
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
            The Power of Text to Game Made Simple
          </h2>
           <p className="text-center text-black max-w-7xl mx-auto mb-18">
              Pikoo is a revolutionary AI game maker free platform that empowers
              anyone to become a game developer. Our three-step process
              harnesses our cutting-edge AI game generator to bring your vision
              to life.
            </p>
         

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
                  Type any idea you can imagine - Our text to game AI engine
                  immediately interprets your prompt and builds a complete,
                  playable AI text game. The ultimate text-to-game generator is
                  more than capable of handling all the coding and design for
                  you.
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
                  Create a truly personalized artificial intelligence game.
                  Upload photos of your friends, and our cutting-edge game AI
                  generator converts them into funny, cute, or heroic in-game
                  avatars. It’s game creation with a personal twist.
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
                  Edit, Play & Share
                </h3>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg text-black/70 md:text-left text-center">
                  The resulting AI generated game is fully customizable. Tweak
                  levels, move objects, and add power-ups - all without writing
                  a single line of code. Once it's perfect, share the game and
                  challenge your squad! wer-ups — no coding needed. Make the
                  game truly yours.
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
      <section className="py-20 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <Image
              src="/fig5.png"
              width={200}
              height={200}
              alt="FAQ retro man cheers icon"
              className="w-32 sm:w-40 lg:w-52 mx-auto mb-6"
            />
            <h2 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-medium leading-tight text-black">
              Frequently asked <br className="sm:hidden lg:block" /> questions
            </h2>
          </div>

          {/* Main Layout: Accordion Left — Image Right (Desktop) */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Accordion - Left Side */}
            <div className="w-full max-w-xl mx-auto lg:mx-0 lg:max-w-none">
              <div className="space-y-0">
                {faqs.map((faq) => (
                  <div key={faq.id} className="border-b border-gray-300">
                    <button
                      onClick={() =>
                        setOpenId(openId === faq.id ? null : faq.id)
                      }
                      className="w-full py-5 sm:py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors rounded-t-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-sm sm:text-base font-medium text-gray-500">
                          {faq.id}:
                        </span>
                        <p className="text-sm sm:text-base font-medium text-gray-900 pr-4">
                          {faq.question}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-500 transition-transform duration-300 flex-shrink-0 ${
                          openId === faq.id ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        openId === faq.id ? "max-h-96 pb-6" : "max-h-0"
                      }`}
                    >
                      <div className="px-8 sm:px-12 text-sm sm:text-base text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image - Right Side (Hidden on mobile, appears on lg+) */}
            <div className="hidden lg:flex justify-center items-start">
              <Image
                src="/fig6.png"
                width={527}
                height={748}
                alt="Child playing on mobile instead of studying"
                className="w-full max-w-lg xl:max-w-xl h-auto drop-shadow-2xl"
                priority
              />
            </div>
          </div>

          {/* Mobile-only image (below accordion) */}
          <div className="flex justify-center mt-12 lg:hidden">
            <Image
              src="/fig6.png"
              width={527}
              height={748}
              alt="Child playing on mobile instead of studying"
              className="w-full max-w-sm mx-auto h-auto"
            />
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
              <p className="mt-4">
                Get the app and start building your AI game generator
                masterpiece today.
              </p>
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
