"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/mixpanel"; // ✅ Add this import

/* -----------------------------
   FAQ SCHEMA (Typed Structure)
------------------------------ */

export type FAQItemType = {
  id: number;
  question: string;
  answer: string;
};

const FAQS: FAQItemType[] = [
  {
    id: 1,
    question: "What is Pikoo?",
    answer:
      "Pikoo is the result of engineers building great AI products for video and gaming creators. We believe that generative AI models will make things easier for game developers and creators.",
  },
  {
    id: 2,
    question: "How does Pikoo create a game from text?",
    answer:
      "When you describe your idea, Pikoo's AI interprets your prompt, identifies the genre, characters, and rules, and instantly generates the game code and assets to produce a complete playable experience.",
  },
  {
    id: 3,
    question: "Do I need coding or game development experience?",
    answer:
      "No experience is required. Pikoo is built as a no-code platform where you simply type your idea, then customize the game using intuitive editing tools.",
  },
  {
    id: 6,
    question: "What types of games can I create?",
    answer:
      "You can create a wide range of games including adventure games, platformers, simple racers, and more. The type of game depends entirely on the idea you provide.",
  },
  {
    id: 7,
    question: "Is Pikoo free to use?",
    answer:
      "Yes. You can create and share games without cost using the platform.",
  },
  {
    id: 8,
    question: "How do I share my game once it's ready?",
    answer:
      "Once your game is complete, you can instantly share it with friends and challenge them to play. The platform makes publishing and sharing simple.",
  },
];

/* -----------------------------
   FAQ Component
------------------------------ */

export default function FAQs() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFAQ = (faq: FAQItemType) => {
    const isOpening = openId !== faq.id;

    // ✅ Only track when opening, not closing
    if (isOpening) {
      trackEvent("FAQ Clicked", {
        faq_question: faq.question,
      });
    }

    setOpenId(isOpening ? faq.id : null);
  };

  return (
    <section className="bg-[#5E9BFF] border-y border-black/10">
      <div className="max-w-7xl mx-auto px-6 py-24">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-white text-lg max-w-3xl opacity-90">
            We're still too young to honestly have "Frequently Asked Questions"
            from other people. In fact, we're so young that we frequently ask
            these questions to ourselves.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {FAQS.map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-xl overflow-hidden transition"
            >
              <button
                onClick={() => toggleFAQ(faq)}
                className="w-full flex justify-between items-center px-6 py-4 bg-neutral-100 text-left cursor-pointer"
              >
                <span className="text-lg font-medium text-black">
                  {faq.question}
                </span>
                <span className="text-xl font-bold text-black">
                  {openId === faq.id ? <ChevronDown /> : <ChevronUp />}
                </span>
              </button>

              {openId === faq.id && (
                <div className="px-6 py-4 text-neutral-700 text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
