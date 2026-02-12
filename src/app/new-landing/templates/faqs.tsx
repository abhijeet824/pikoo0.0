"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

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
    question: "What is Pikoo AI?",
    answer:
      "Pikoo is the result of engineers building powerful AI tools for video and gaming creators. We believe generative AI will make storytelling and game creation dramatically easier.",
  },
  {
    id: 2,
    question: "Who is Pikoo AI for?",
    answer:
      "Pikoo AI is built for creators, indie game developers, storytellers, and anyone experimenting with AI-powered content tools.",
  },
  {
    id: 3,
    question: "How do we come up with ideas on what to build?",
    answer:
      "We explore real creator workflows, test emerging AI capabilities, and build tools that solve practical storytelling and game development challenges.",
  },
  {
    id: 4,
    question: "Do I need coding skills to use the Game Generator AI?",
    answer:
      "No coding is required. Our goal is to empower creators of all skill levels to build interactive experiences easily.",
  },
];

/* -----------------------------
   FAQ Component
------------------------------ */

export default function FAQs() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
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
            We’re still too young to honestly have “Frequently Asked Questions”
            from other people. In fact, we’re so young that we frequently ask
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
                onClick={() => toggleFAQ(faq.id)}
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
