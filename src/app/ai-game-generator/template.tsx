"use client";


import Image from "next/image";
import { ChevronDown } from "lucide-react";

import { useState } from "react";
import Script from "next/script";
import type { FAQPage, Question, Answer, WithContext } from "schema-dts";
import Header from "@/components/SharedComponents/Header";
import Footer from "@/components/SharedComponents/Footer";

const faqs = [
  {
    id: "01",
    question: "Is Pikoo truly a free AI game making tool?",
    answer: "Yes! You can absolutely make your own game for free using our platform.",
  },
  {
    id: "02",
    question: "Can I create a game using AI?",
    answer: "Yes, the entire purpose of Pikoo is to let you create games using AI.",
  },
  {
    id: "03",
    question: "Can I really create a playable game in minutes?",
    answer: "The initial core game loop is delivered in minutes. Our text-to-game AI engine interprets your prompt and builds a complete, playable video game in minutes.",
  },
  {
    id: "04",
    question: "Do I need to be a programmer to use Pikoo?",
    answer: "Absolutely not. Pikoo is designed to be a no-code, game generating AI tool. You only need to type your idea.",
  },
  {
    id: "05",
    question: "What kind of games can I create?",
    answer: "Our versatile platform allows for the creation of various game genres, from simple platformers and adventure stories to unique racing challenges.",
  },
  {
    id: "06",
    question: "If the AI creates the game, can I still edit it?",
    answer: "Yes. The resulting AI generated game is fully customizable. While the initial creation is done via our text to game tool, you have complete control to modify it in the app with the same procedure.",
  },
];

// FIXED: Added 'as const' to @context and cast the map result to Question[]
const faqSchema: WithContext<FAQPage> = {
  "@context": "https://schema.org" as const,
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    } as Answer,
  })) as Question[],
};

export default function Template() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        // strategy="beforeInteractive" is usually for external scripts, 
        // for JSON-LD inline, default strategy or "afterInteractive" is fine.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen bg-white overflow-hidden mt-20 text-justify">
        <div className="absolute inset-0 pointer-events-none">
          <div className="relative w-full h-full">
            <Image
              src="https://thumbs.dreamstime.com/b/cute-fox-mechanic-arcade-pixel-art-style-cartoon-charming-illustration-wearing-goggles-holding-wrench-set-vibrant-422497146.jpg"
              alt="Pikoo Mascot"
              fill
              className="object-cover object-bottom opacity-50 lg:opacity-60"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white/80" />
          </div>
        </div>

        <div className="relative z-10 flex min-h-screen flex-col justify-end pb-20 lg:justify-center lg:pb-0">
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-16 text-center">
            <div className="max-w-5xl mx-auto space-y-10 lg:space-y-16">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-none tracking-tight text-black">
                Best AI Game
                <br className="hidden sm:block" /> Generator Free
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-black/80 font-medium max-w-4xl mx-auto leading-relaxed">
                Pikoo is here to bring a revolution in digital creation,
                designed to dismantle the traditional barriers of game
                development. We believe that anyone, regardless of coding
                experience, should have the power to create, share, and play the
                games they dream up.
              </p>

              <p className="text-xl sm:text-2xl lg:text-3xl text-black font-semibold">
                Your wildest game ideas turned into reality, with the best AI
                Game Creator.
              </p>

              <div className="mt-16 inline-block rounded-2xl bg-black/5 px-10 py-8 backdrop-blur-sm">
                <p className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black">
                  20K+
                </p>
                <p className="mt-2 text-base sm:text-lg lg:text-xl uppercase tracking-widest text-black/70 font-martian-mono">
                  creators building incredible games with AI!
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-black/50" />
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 lg:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
          <div className="text-center space-y-8 mb-20 lg:mb-32">
            <h2 className="text-5xl sm:text-6xl lg:text-8xl font-martian-mono text-black leading-tight">
              The Power of Text-to-Game Made Simple
            </h2>
            <div className="max-w-5xl mx-auto space-y-6 text-lg lg:text-2xl text-black/90 text-justify">
              <p>
                Pikoo is a top-tier AI game making tool that takes the hassle
                out of development. Whether you are a beginner or a veteran
                developer, our platform is designed to let you make a game with
                AI in minutes. At its core, it is fast, free, and fun to create.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-12 lg:mb-20">
            <div className="flex flex-col items-center text-center justify-center space-y-8">
              <Image
                src="https://dp0rksi384o97.cloudfront.net/media/3498/conversions/ai-game-generator-webp.webp"
                alt="Describe Your Game"
                width={1200}
                height={800}
                className=" rounded-2xl shadow-2xl"
              />
              <div className="space-y-6">
                <h3 className="text-4xl lg:text-5xl font-martian-mono font-bold text-black">
                  Describe Your Game
                </h3>
                <p className="text-black/70 text-lg lg:text-xl max-w-md mx-auto text-justify">
                  Simply type any idea you can imagine. Describe your vision, genre, 
                  art style, and core mechanics. Our text-to-game AI engine immediately 
                  builds a playable game.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center justify-start space-y-8 lg:mt-20">
              <Image
                src="https://object.pixocial.com/pixocial/je1e0et7xxpouykyy6yz2efs.jpg"
                alt="Add Friends"
                width={1200}
                height={800}
                className="rounded-2xl shadow-2xl"
              />
              <div className="space-y-6">
                <h3 className="text-4xl lg:text-5xl font-martian-mono font-bold text-black">
                  Add Friends as Characters
                </h3>
                <p className="text-black/70 text-lg lg:text-xl max-w-md mx-auto text-justify">
                  Upload photos of your friends, and our AI video game creator converts 
                  them into funny, cute, or heroic in-game avatars.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-medium text-black">
              Frequently asked questions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
            <div className="space-y-0">
              {faqs.map((faq) => (
                <div key={faq.id} className="border-b border-gray-300 py-4">
                  <button
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                    className="w-full py-4 flex items-center justify-between text-left hover:bg-gray-50 rounded-lg px-4"
                  >
                    <div className="flex items-center space-x-6">
                      <span className="text-gray-500 font-medium text-lg">{faq.id}:</span>
                      <h3 className="text-gray-900 font-medium text-lg lg:text-xl">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 transition-transform ${
                        openId === faq.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openId === faq.id ? "max-h-96 pb-8 px-12" : "max-h-0"
                    }`}
                  >
                    <p className="text-gray-600 text-base lg:text-lg">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden lg:block">
              <Image
                src="https://www.shutterstock.com/image-photo/portrait-boy-smiling-holding-game-600nw-2486714279.jpg"
                alt="Playing on mobile"
                width={800}
                height={600}
                className="w-full h-auto rounded-xl drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}