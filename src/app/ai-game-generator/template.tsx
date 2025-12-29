"use client";

import Header from "@/components/Header";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import Footer from "@/components/Footer";
import { useState } from "react";
import Script from "next/script";
import type { FAQPage, Question, Answer } from "schema-dts";

const faqs = [
  {
    id: "01",
    question: "Is Pikoo truly a free AI game making tool?",
    answer:
      "Yes! You can absolutely make your own game for free using our platform.",
  },
  {
    id: "02",
    question: "Can I create a game using AI?",
    answer:
      "Yes, the entire purpose of Pikoo is to let you create games using AI.",
  },
  {
    id: "03",
    question: "Can I really create a playable game in minutes?",
    answer:
      "The initial core game loop is delivered in minutes. Our text-to-game AI engine interprets your prompt and builds a complete, playable video game in minutes.",
  },
  {
    id: "04",
    question: "Do I need to be a programmer to use Pikoo?",
    answer:
      "Absolutely not. Pikoo is designed to be a no-code, game generating AI tool. You only need to type your idea.",
  },
  {
    id: "05",
    question: "What kind of games can I create?",
    answer:
      "Our versatile platform allows for the creation of various game genres, from simple platformers and adventure stories to unique racing challenges.",
  },
  {
    id: "06",
    question: "If the AI creates the game, can I still edit it?",
    answer:
      "Yes. The resulting AI generated game is fully customizable. While the initial creation is done via our text to game tool, you have complete control to modify it in the app with the same procedure.",
  },
];

const faqSchema: FAQPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map<Question>((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    } satisfies Answer,
  })) satisfies readonly Question[],
} satisfies FAQPage;

export default function Teamplate() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <Header />

      {/* Hero Section: Improved with better vertical spacing and mobile-friendly text sizes */}
      <section className="relative min-h-screen bg-white overflow-hidden mt-20 text-justify">
        {/* Full-bleed background mascot - larger, more subtle, positioned lower */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="relative w-full h-full">
            <Image
              src="https://thumbs.dreamstime.com/b/cute-fox-mechanic-arcade-pixel-art-style-cartoon-charming-illustration-wearing-goggles-holding-wrench-set-vibrant-422497146.jpg"
              alt="Pikoo Mascot"
              fill
              className="object-cover object-bottom opacity-50 lg:opacity-60"
              priority
            />
            {/* Optional subtle gradient overlay for better text readability */}
            <div className="absolute inset-0 bg-linear-to-b from-white via-transparent to-white/80" />
          </div>
        </div>

        {/* Content container - centered but with more breathing room on large screens */}
        <div className="relative z-10 flex min-h-screen flex-col justify-end pb-20 lg:justify-center lg:pb-0">
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-16 text-center">
            <div className="max-w-5xl mx-auto space-y-10 lg:space-y-16">
              {/* Main headline - bigger impact with gradient or bold styling */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-none tracking-tight text-black">
                Best AI Game
                <br className="hidden sm:block" /> Generator Free
              </h1>

              {/* Main description */}
              <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-black/80 font-medium max-w-4xl mx-auto leading-relaxed">
                Pikoo is here to bring a revolution in digital creation,
                designed to dismantle the traditional barriers of game
                development. We believe that anyone, regardless of coding
                experience, should have the power to create, share, and play the
                games they dream up.
              </p>

              {/* Secondary tagline */}
              <p className="text-xl sm:text-2xl lg:text-3xl text-black font-semibold">
                Your wildest game ideas turned into reality, with the best AI
                Game Creator.
              </p>

              {/* Stats highlight - more prominent */}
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

        {/* Optional scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-black/50" />
        </div>
      </section>

      {/* Power of Text-to-Game Section: Changed to vertical stack on mobile for better readability */}
      <section className="py-20 lg:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
          {/* Header */}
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
              <p>
                Our groundbreaking technology translates natural language - your
                game idea - directly into a functional, playable experience,
                completely eliminating the need for complex configurations and
                putting the focus purely on creativity and concept design.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl text-center font-martian-mono text-black">
              3 Steps to Create Your Masterpiece
            </h2>
            <p className="mt-8 max-w-4xl mx-auto text-lg lg:text-xl text-black text-justify">
              The core of the Pikoo platform is a streamlined workflow
              guaranteed to turn your imagination into reality. Stepping and
              playing into that reality requires you just three steps.
            </p>
          </div>

          {/* New Layout: Two cards side-by-side on top, one full-width at the bottom */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-12 lg:mb-20">
            {/* Step 1 - Left top */}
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
                  This is the most crucial step, where you define the universe
                  of your game. Simply type any idea you can imagine. Describe
                  your vision, genre, art style, and core mechanics. Our
                  text-to-game AI games maker engine immediately builds a
                  complete, playable AI text game. This process takes minutes,
                  not months, delivering a fully-functional game foundation
                  instantly.
                </p>
              </div>
            </div>

            {/* Step 2 - Right top */}
            <div className="flex flex-col items-center text-center justify-start space-y-8 lg:mt-20">
              <Image
                src="https://object.pixocial.com/pixocial/je1e0et7xxpouykyy6yz2efs.jpg"
                alt="Add Friends as Characters"
                width={1200}
                height={800}
                className="rounded-2xl shadow-2xl"
              />
              <div className="space-y-6">
                <h3 className="text-4xl lg:text-5xl font-martian-mono font-bold text-black">
                  (Bonus) Add Your Friends as Characters
                </h3>
                <p className="text-black/70 text-lg lg:text-xl max-w-md mx-auto text-justify">
                  For that extra touch of fun and personalization, Pikoo offers
                  a unique feature: character generation from photographs.
                  Upload photos of your friends, and our cutting-edge AI video
                  game creator converts them into funny, cute, or heroic in-game
                  avatars. This feature instantly grounds the game in reality,
                  making it more engaging for both you and your friends.
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 - Full width bottom */}
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col items-center justify-between text-center space-y-8">
              <Image
                src="https://wp.technologyreview.com/wp-content/uploads/2024/09/251125_aigaming-hero.jpg?w=3000"
                alt="Edit, Play & Share"
                width={1600}
                height={900}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="space-y-6">
                <h3 className="text-4xl lg:text-5xl font-martian-mono font-bold text-black">
                  Edit, Play & Share
                </h3>
                <p className="text-black/70 text-lg lg:text-xl max-w-3xl mx-auto text-justify">
                  Once the AI has laid the foundation, you will assume the
                  control, since the resulting AI generated game is fully
                  customizable. The easy game maker software will also help you
                  personalize it to your liking without writing a single line of
                  code. When it's perfect, share it and challenge your squad!
                  The instant sharing feature means your game can go from
                  concept to community challenge in a single session.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Genres Section: Vertical on small screens, horizontal on larger */}
      <section className="py-16 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 text-center space-y-16">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-martian-mono text-black">
              Game Genres and Possibilities
            </h2>
            <p className="mt-8 max-w-4xl mx-auto text-lg lg:text-xl text-black">
              With Pikoo, the only limit is your imagination. Our versatile
              platform allows for the creation of various game genres including:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
            <div className="space-y-6">
              <Image
                src="https://www.gematsu.com/wp-content/uploads/2024/08/RetroRealms-Halloween_2024_08-13-24_005.jpg"
                alt="Platformers"
                width={1000}
                height={600}
                className="w-full h-auto rounded-xl"
              />
              <p className="text-2xl font-bold text-black">Platformers:</p>
              <p className="text-black/70 text-base lg:text-lg text-justify">
                Create classic side-scrolling adventures with complex jumps and
                power-ups.
              </p>
            </div>

            <div className="space-y-6">
              <Image
                src="https://thumbs.dreamstime.com/z/pixel-art-fantasy-game-scene-showing-treasure-hunter-exploring-crystal-cave-pixel-art-illustration-depicts-captivating-scene-373778885.jpg"
                alt="Adventure Stories"
                width={1000}
                height={600}
                className="w-full h-auto rounded-xl"
              />
              <p className="text-2xl font-bold text-black">
                Adventure Stories:
              </p>
              <p className="text-black/70 text-base lg:text-lg text-justify">
                Build intricate worlds and narratives with deep lore and
                exploration.
              </p>
            </div>

            <div className="space-y-6">
              <Image
                src="https://www.arabnews.jp/en/wp-content/uploads/sites/2/2025/05/https___hypebeast.com_image_2025_05_08_exclusive-nissan-x-kentaro-yoshida-formula-e-game-release-info-001-1024x682.jpg"
                alt="Racing Challenges"
                width={1000}
                height={600}
                className="w-full h-auto rounded-xl"
              />
              <p className="text-2xl font-bold text-black">
                Racing Challenges:
              </p>
              <p className="text-black/70 text-base lg:text-lg text-justify">
                Design unique tracks and physics for high-speed competition.
              </p>
            </div>
          </div>

          <p className="max-w-4xl mx-auto text-lg lg:text-xl text-black text-justify">
            Start creating your next viral game today using our powerful AI game
            generator. The possibilities extend far beyond traditional genres,
            allowing you to blend mechanics and create entirely new gaming
            experiences.
          </p>
        </div>
      </section>

      {/* Community & Free Section: Combined with better spacing */}
      <section className="py-16 lg:py-32 bg-white text-center space-y-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 space-y-16">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-martian-mono text-black">
              Be A Part of AI Game Maker Community
            </h2>
            <p className="mt-8 max-w-4xl mx-auto text-lg lg:text-xl text-black text-justify">
              Our platform is the simplest way to make a game with AI. And
              that’s why we are quickly becoming the global hub for no-code game
              creators. This active community provides support, challenges, and
              endless inspiration for your next project. Engage in weekly design
              contests, share tips on using this amazing AI game generating tool
              effectively, and play thousands of games made by creators just
              like you.
            </p>
          </div>

          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-martian-mono text-black">
              Why is Pikoo the Best AI Game Builder?
            </h2>
            <p className="mt-8 max-w-4xl mx-auto text-lg lg:text-xl text-black text-justify">
              There is not a simple answer to that question. It is really an
              experience that you cannot miss with our AI game creation tools in
              easy steps. The revolutionary process is centered on making game
              development instantaneous and accessible. Pikoo serves as your
              personal AI game builder, managing all the intricate code and
              design assets from a simple text prompt. This is the fundamental
              difference: we don't just provide tools; we provide automated
              creation.
            </p>
          </div>

          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-martian-mono text-black">
              Create AI Games For Free
            </h2>
            <p className="mt-8 max-w-4xl mx-auto text-lg lg:text-xl text-black text-justify">
              By now, it must be evident to you that Pikoo is more than just an
              easy game maker. We're proud to offer the world's best AI game
              generator for free so you can create, play and share games with
              your friends with zero cost. Accessibility means affordability,
              and our commitment is to ensure that creative freedom is not
              limited by budget.
            </p>
          </div>

          <Image
            src="https://t4.ftcdn.net/jpg/05/14/68/11/360_F_514681194_X4uxFIFOVFjD2gnlwNkmY84szHq5rVo0.jpg"
            alt="Community"
            width={800}
            height={600}
            className="mx-auto w-full max-w-4xl h-auto rounded-xl shadow-2xl"
          />
        </div>
      </section>

      {/* FAQ Section: Full-width FAQ list on mobile, side-by-side on large screens */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <Image
              src="https://thumbs.dreamstime.com/b/cute-fox-mechanic-arcade-pixel-art-style-cartoon-charming-illustration-wearing-goggles-holding-wrench-set-vibrant-422497146.jpg"
              alt="FAQ"
              width={400}
              height={300}
              className="w-32 lg:w-52 mx-auto mb-8"
            />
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
                      <span className="text-gray-500 font-medium text-lg">
                        {faq.id}:
                      </span>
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
                    <p className="text-gray-600 text-base lg:text-lg">
                      {faq.answer}
                    </p>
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