"use client";
import BusinessGains from "@/components/businessGains";
import TechnologiesOffer from "@/components/TechnologiesOffer";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";
import Link from "next/link";

const gainsHeading =
  "How Our Search Experience Optimization (SXO) Can Transform Your Business";
const gainsDesc = [
  "At Baking AI, we go beyond traditional SEO with Search Experience Optimization (SXO) , a unified approach that blends SEO, AIO (AI Optimization), GEO (Generative Experience Optimization), and AEO (Answer Engine Optimization).",
  "Our SXO services help businesses not just rank higher but also deliver the best possible user experience across search, AI assistants, and generative platforms. With SXO, you don’t just get traffic, you get qualified visibility, enhanced credibility, and sustained growth.",
];

const gainsCards = [
  {
    title: "SEO (Search Engine Optimization)",
    paragraphs: [
      "Many businesses struggle to get noticed online, even with great products or services. The challenge is simple: without the right keywords and structured content, your website remains invisible to the audience that matters.",
      "At Baking AI, we fix this by applying SEO strategies built for visibility and impact. Our team uses advanced keyword planning, content structuring, and AI-driven analytics to ensure your website ranks higher and attracts the right visitors. Instead of wasting resources on guesswork, we deliver measurable results with content that search engines favor.",
      "The outcome is straightforward more qualified traffic, stronger brand credibility, and higher conversions. With our SEO service, you save valuable time and gain consistent business growth by being exactly where your customers are searching.",
    ],
  },
  {
    title: "AIO (AI Optimization)",
    paragraphs: [
      "AI platforms like ChatGPT, Gemini, and Claude are becoming the new search engines, but most businesses have no idea how to appear in these AI-driven results. The pain point? Your brand risks being left out of critical customer interactions if you aren’t optimized for these platforms.",
      "Baking AI solves this with AI Optimization (AIO). We prepare and structure your content so that AI assistants recognize, understand, and surface your brand when customers ask for recommendations. From prompt engineering to data structuring, we ensure your business is AI-ready. ",
      "This isn’t about future trends, it's already happening. With our AIO service, you save time by cutting through the complexity of AI visibility while positioning your brand to capture new demand, driving faster growth in an evolving digital landscape.",
    ],
  },
  {
    title: "GEO (Generative Experience Optimization)",
    paragraphs: [
      "Generative AI platforms are changing how people discover businesses, but here’s the pain point: without optimization, your content risks being misrepresented, overlooked, or buried in AI-generated outputs. That means missed opportunities and lost credibility.",
      "Baking AI addresses this with Generative Experience Optimization (GEO). We design content strategies that align with generative models, ensuring your brand is accurately represented and easily discoverable. By combining structured data with generative AI insights, we help you stay visible where customers are increasingly looking for AI-generated answers.",
      "The benefit is direct: less time spent worrying about misinformation or lack of visibility, and more focus on converting customers who already trust what they see. With GEO, you not only safeguard your brand’s presence but also accelerate business growth in the AI-first era.",
    ],
  },
  {
    title: "AEO (Answer Engine Optimization)",
    paragraphs: [
      "Users today don’t just browse, they expect instant answers. The pain point is clear: if your business isn’t optimized for SERP features, featured snippets, or voice search, you’re invisible when customers are looking for quick solutions.",
      "Baking AI changes that with Answer Engine Optimization (AEO). We create structured, intent-driven content that search engines love to showcase in prime answer boxes and voice results. This positions your business as the immediate solution, building trust and credibility with customers at the exact moment of need. ",
      "The result is faster discovery, higher click-through rates, and stronger brand authority. With our AEO service, you save time by skipping outdated SEO tactics and focus directly on what works, getting found faster and converting more efficiently, fueling sustainable growth.",
    ],
  },
  {
    title: "Higher Engagement",
    paragraphs: [
      "Publishing content is easy. Driving meaningful engagement is the real challenge. Businesses often invest heavily in content that fails to connect, wasting resources. Baking AI’s Higher Engagement strategies focus on tailoring answers, insights, and interactions to match user intent.",
      "Using predictive analytics and AI-powered personalization, we help brands capture attention and keep audiences engaged longer. The outcome is more than clicks, its relationships built on relevance and trust. Our approach saves time by eliminating trial-and-error campaigns while driving deeper engagement that translates directly into business growth.",
    ],
  },
  {
    title: "Future-Proofing",
    paragraphs: [
      "Most businesses play catch-up when technology shifts, losing ground to faster-moving competitors. With AI transforming search and discovery, waiting is not an option. Baking AI’s Future-Proofing service positions your brand at the forefront of SEO, AIO, GEO, and AEO.",
      "We anticipate trends, adapt your digital presence, and ensure your content is aligned with where search is heading, not just where it is today. ",
      "The advantage is clear: you stay visible, competitive, and relevant in an AI-driven ecosystem. Our future-proofing strategies save time by reducing rework and keep your business in sustained growth mode, even as the market evolves.",
    ],
  },
];

const technologies = [
  {
    type: "Frameworks & Platforms",
    subTechs: [
      {
        name: "MLflow ",
        desc: "Manage experiments, reproducibility, and deployment for AI-driven SXO workflows.",
      },
      {
        name: "Kedro",
        desc: "Build modular, reusable pipelines for scalable SXO data processing.",
      },
      {
        name: "LangChain",
        desc: "Connect structured data with LLMs for GEO and AIO optimization.",
      },
      {
        name: "ElasticSearch",
        desc: "Power intelligent search and indexing.",
      },
      {
        name: "Schema.org / JSON-LD",
        desc: "Implement structured data for AEO.",
      },
    ],
  },
  {
    type: "Libraries",
    subTechs: [
      {
        name: "Transformers (HuggingFace)",
        desc: "AI model fine-tuning for GEO/AIO.",
      },
      {
        name: "OpenAI / Anthropic APIs",
        desc: "For testing content discoverability across AI platforms.",
      },
    ],
  },
];

const offers = [
  {
    name: "SXO Consulting",
    desc: "Strategic guidance on unifying SEO, AIO, GEO, and AEO.",
  },
  {
    name: "Search-AI Readiness Audit ",
    desc: "Benchmark your discoverability across search engines and AI assistants.",
  },
  {
    name: "AI-Optimized Content Development",
    desc: "Intelligent blogs, FAQs, and structured content optimized for SXO.",
  },
  {
    name: "Generative AI Visibility",
    desc: "Techniques to ensure your brand surfaces in generative search outputs.",
  },
  {
    name: "Answer Engine Optimization (AEO)",
    desc: "Structured snippets and voice-search strategies for higher SERP presence.",
  },
];

const faqs = [
  {
    question: "What is SXO (Search Experience Optimization)?",
    answer:
      "SXO combines SEO, AIO, GEO, and AEO to optimize not only for traditional search engines but also for AI assistants and generative platforms.",
  },
  {
    question: "How is SXO different from SEO?",
    answer:
      "SEO focuses on rankings in Google. SXO ensures visibility across Google + AI platforms + voice assistants + generative AI experiences.",
  },
  {
    question: "Why do businesses need SXO now?",
    answer:
      "Because AI-driven search is becoming the norm, and brands that optimize early will own the future of visibility.",
  },
  {
    question: "What kind of businesses benefit from SXO?",
    answer:
      "Any business aiming to stay ahead in organic search, AI-driven content discovery, and brand authority building.",
  },
  {
    question: "Is SXO a one-time process?",
    answer:
      "No. SXO requires ongoing monitoring, updates, and adaptation as AI search platforms evolve.",
  },
  {
    question: "What results can I expect?",
    answer:
      "Increased traffic, stronger brand authority across AI platforms, and higher conversions due to improved search experiences.",
  },
  {
    question: "How do we get started?",
    answer:
      "Schedule a call with us. We'll audit your current search presence and map out a tailored SXO roadmap.",
  },
];

const sections = [
  {
    name: "Business gains",
    link: "marketing-gains",
  },
  {
    name: "Development process",
    link: "marketing-process",
  },
  {
    name: "Technologies",
    link: "marketing-technologies",
  },
  {
    name: "What do we offer",
    link: "marketing-offer",
  },
  {
    name: "FAQs",
    link: "faq",
  },
];

export default function SXO() {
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
    <div>
      <div className="bg-[url('/glossary.png')] w-zreen text-center h-[50vh] bg-cover bg-no-repeat flex flex-col justify-center">
        <div className="bg-gray-700/50 h-[50vh] absolute w-full left-0 top-20 z-10"></div>
        <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white z-20 lg:leading-[1em]">
          Product Development
        </h1>
        <p className="text-white max-w-7-xl text-xl m-4 z-20">
          From idea to launch, streamline every stage of product creation with
          smart, scalable tools.
        </p>
      </div>
      <div className="lg:grid-cols-4 lg:grid px-j0 lg:px-44">
        <div className="lg:col-span-1 hidden lg:block">
          <div className="sticky top-20 py-32 space-y-4 pl-24">
            {sections.map((section) => (
              <div
                key={section.name}
                className="text-muted-foreground hover:text-black hover:cursor-pointer"
              >
                <Link href={`#${section.link}`}>{section.name}</Link>
              </div>
            ))}
            <button aria-label="Schedule a call" className="zapier-btn-primary">
              Book a call
            </button>
          </div>
        </div>
        <div className="lg:col-span-3">
          <BusinessGains
            gainsHeading={gainsHeading}
            gainsDesc={gainsDesc}
            gainsCards={gainsCards}
          />

          <div className="pt-44" id="marketing-process">
            <img
              className="lg:rounded-3xl lg:px-0 px-4"
              src="/sxoDevProcess.png"
              alt="ai marketing development process"
            />
          </div>
          <TechnologiesOffer technologies={technologies} offers={offers} />
          <section className="py-16 lg:py-24" id="faq">
            <div className="zapier-container bg-zapier-offwhite pt-8 rounded-3xl">
              <div className="text-center py-4  lg:py-0">
                <h2 className="text-2xl font-bold">
                  Frequenty Asked Questions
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
                              <div className="p-4 px-8 w-[80vw] lg:w-full">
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
          <section className="container mx-auto px-6 pb-20">
            <div className="rounded-2xl border p-8 md:p-12">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Ready to future-proof your search presence with SXO (SEO +
                    AIO + GEO + AEO)?
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Let’s talk and start shaping your brand’s visibility in the
                    AI-driven search era.
                  </p>
                </div>
                <button
                  aria-label="Schedule a call"
                  className="zapier-btn-primary"
                >
                  Book a call
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
