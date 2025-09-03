"use client";

import { Minus, Plus } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { motion } from "motion/react";
import { TypewriterEffect } from "./ui/typewriter-effect";

const faqs = [
  {
    question: "What is Answer Engine Optimization (AEO)?",
    answer:
      "Answer Engine Optimization (AEO) is the process of optimizing content to appear as direct answers in AI-driven results like Google’s AI Overviews, voice assistants, and chat-based search. AEO focuses on delivering concise, structured, and contextually relevant answers that align with user queries.",
  },
  {
    question: "How is AI marketing different from traditional SEO?",
    answer:
      "AI marketing uses machine learning and automation to analyze behavior, personalize content, and generate data-driven campaigns. Traditional SEO, in contrast, focuses on optimizing for search engine rankings through keywords, backlinks, and technical improvements. AI marketing adapts faster to trends and powers real-time optimization.",
  },
  {
    question: "Can AI content rank in Google’s AI Overviews?",
    answer:
      "Yes, AI-generated content can rank in Google’s AI Overviews if it is factually accurate, original, clearly structured, and aligned with search intent. Human editing and quality assurance are essential to ensure it meets Google’s helpful content standards.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Results vary by strategy and competition, but you can typically expect to see measurable outcomes within 4–12 weeks. AI-driven optimizations may accelerate performance through faster content deployment and testing.",
  },
  {
    question: "Is Baking AI suitable for startups or large enterprises?",
    answer:
      "Baking AI is scalable and flexible—ideal for startups seeking growth and efficiency, as well as enterprises needing intelligent automation and content at scale. It adapts to different business needs, offering both affordability and power.",
  },
];

const words = [
  {
    text: "Frequently",
    className: "zapier-heading-lg",
  },
  {
    text: "Asked",
    className: "zapier-heading-lg",
  },
  {
    text: "Questions",
    className: "zapier-heading-lg",
  },
];

export function FAQ() {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setOpenIndexes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(i)) {
        newSet.delete(i); // Close
      } else {
        newSet.add(i); // Open
      }
      return newSet;
    });
  };

  return (
    <section className="py-16 lg:py-24">
      <div className="zapier-container bg-zapier-offwhite rounded-3xl">
        <div className="text-center py-12 lg:py-24">
          <h2 className=" inline ">
            <TypewriterEffect words={words} />
          </h2>
        </div>
        <div>
          <div className="space-y-6 py-12">
            {faqs.map((question, i) => {
              const isOpen = openIndexes.has(i);
              return (
                <div key={i} className="border-t pt-4">
                  <button
                    onClick={() => toggle(i)}
                    className="flex items-center justify-between w-full px-8 text-left text-lg font-semibold text-zapier-dark"
                  >
                    <span className={isOpen ? "text-zapier-blue" : ""}>
                      {question.question}
                    </span>
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-zapier-blue" />
                    ) : (
                      <Plus className="w-5 h-5 text-zapier-blue" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-4 px-8 w-[80vw] lg:w-[60vw]">
                          {question.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
