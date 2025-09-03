"use client";
import BusinessGains from "@/components/businessGains";
import TechnologiesOffer from "@/components/TechnologiesOffer";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";
import Link from "next/link";

const gainsHeading = "How AI-Powered Content Creation Drives Real Growth";
const gainsDesc = [
  "Content still rules, what’s changed is how fast and how smart you can create it. At Baking AI, we use advanced language models to generate SEO-friendly content that performs, ranks, and scales with your needs.",
];

const gainsCards = [
  {
    title: "SEO-Optimized Blog Posts",
    paragraphs: [
      "Most businesses struggle to keep up with the demand for high-quality blog content that actually ranks. Writing consistently, picking the right keywords, and staying relevant is time-consuming and often hit-or-miss",
      "That’s where we come in. Our AI-powered blog writing service delivers SEO-optimized posts built around strategic keyword research. We don’t just generate content. We create content that search engines prioritize and your audience actually wants to read.",
      "Whether you need one post or an entire content calendar, we scale to match your needs. You get consistent visibility, better rankings, and more traffic without burning out your team.",
    ],
  },
  {
    title: "Product Descriptions",
    paragraphs: [
      "Generic product descriptions cost you sales. Customers bounce when they can’t quickly see the value and your team can’t afford to rewrite every SKU or variation manually.",
      "Our AI-driven product description service crafts clear, conversion-optimized copy tailored to your brand voice. Whether you're listing 10 products or 10,000, we generate descriptions that highlight benefits, drive urgency, and support your SEO goals.",
      "You get better engagement, faster time-to-market, and more conversions, all without spending hours behind a keyboard.",
    ],
  },
  {
    title: "Landing Page Copy",
    paragraphs: [
      "Landing pages that don’t convert are a waste of money and traffic. The problem? Writing effective copy that speaks directly to your audience is tough and testing versions eats up time.",
      "We deliver AI-assisted landing page copy that’s persuasive, targeted, and built for engagement. Every headline, CTA, and section is structured to guide your visitors toward action, not distraction.",
      "You get high-performance pages written in a fraction of the time—boosting conversions and freeing up your team to focus on strategy, not wordsmithing",
    ],
  },
  {
    title: "Social Media Content ",
    paragraphs: [
      "Keeping up with daily posts, trends, and algorithms is a full-time job and most teams are already maxed out. If your social feeds are running dry or off-message, you're leaving engagement on the table.",
      "Our AI-powered content engine creates scroll-stopping captions, threads, and posts tailored to your brand and audience. From fast takes to planned campaigns, we help you stay visible, relevant, and consistent without burning hours every week.",
      "You save time, show up more often, and keep your community engaged without the content fatigue.",
    ],
  },
  {
    title: "Newsletter Drafts",
    paragraphs: [
      "Email newsletters work when they’re done right. But writing them regularly, making them feel personal, and keeping the open rates up is a real challenge for busy teams.",
      "We solve that. Our AI-assisted newsletter drafts are designed to sound human, stay on-brand, and drive clicks. You get personalized messaging that your audience actually wants to read without starting from a blank page every time.",
      "We help you stay top-of-mind with content that builds trust and drives traffic saving you time and lifting your email performance.",
    ],
  },
  {
    title: "Content Briefs ",
    paragraphs: [
      "Content teams waste hours researching, outlining, and aligning on what to write, especially when scaling output. Starting without a solid brief leads to rework, delays, and inconsistent quality.",
      "Our AI-assisted content briefs give your writers everything they need upfront: keyword focus, structure, tone, and intent—all backed by smart research. Whether you use in-house writers or freelancers, these briefs set the stage for faster, sharper content.",
      "You get better results with less back-and-forth. More output, fewer headaches, and a smoother path to publish.",
    ],
  },
];

const technologies = [
  {
    type: "AI & NLP Tools",
    subTechs: [
      {
        name: "Surfer SEO, Clearscope, SEMrush",
        desc: "to guide keyword placement and on-page optimization",
      },
      {
        name: "Grammarly + Hemingway",
        desc: "for readability and grammar QA",
      },
    ],
  },
  {
    type: "Platforms & Integration",
    subTechs: [
      {
        name: "CMS platforms (WordPress, Webflow, Ghost, etc.)",
        desc: "",
      },
      {
        name: "Marketing tools (HubSpot, Mailchimp, Buffer)",
        desc: "",
      },
      {
        name: "API support for content at scale",
        desc: "",
      },
    ],
  },
];

const offers = [
  {
    name: "Content Strategy & Planning",
    desc: "We help you define the right topics, keywords, and formats to hit your goals, whether it's SEO growth, lead gen, or brand visibility.",
  },
  {
    name: "Automated Content Creation",
    desc: "From blog posts to product pages, we generate content that’s ready to go - fast, accurate, and aligned with your brand voice.",
  },
  {
    name: "Content QA & Optimization",
    desc: "We ensure everything that goes out hits quality benchmarks: tone, clarity, SEO, and user intent.",
  },
  // {
  //   name: "Personalized Content Generation",
  //   desc: "AI-generated emails, ad copy, and headlines customized for different segments to boost clicks, opens, and conversions.",
  // },
];

const faqs = [
  {
    question: "Is the content actually readable?",
    answer:
      "Yes. We fine-tune our models for clarity, tone, and engagement. Our content reads like it was written by a human because it's reviewed by one.",
  },
  {
    question: "Will it rank on Google?",
    answer:
      "That’s the goal. We build around SEO best practices, use SERP analysis tools, and optimize for featured snippets and topical authority.",
  },
  {
    question: "Can you match our brand voice?",
    answer:
      "Absolutely. We can ingest existing content to learn your tone or work with your team to lock it in.",
  },
  {
    question: "How fast is the turnaround?",
    answer:
      "Depends on the volume and format, but blog content can often be delivered within 24–72 hours.",
  },
  {
    question: "Do we own the content?",
    answer:
      "Yes. All content we create for you is 100% yours strings attached.",
  },
];

const steps = [
  {
    number: "1",
    title: "Strategy & Keyword Planning",
    icon: "❓",
    color: "bg-[#0B4F80]",
    height: "h-[260px]",
  },
  {
    number: "2",
    title: "AI Content Generation",
    icon: "💡",
    color: "bg-[#1F87C7]",
    height: "h-[280px]",
  },
  {
    number: "3",
    title: "Review & Optimization",
    icon: "🖱️",
    color: "bg-[#33C2E8]",
    height: "h-[300px]",
  },
  {
    number: "4",
    title: "Delivery & Scheduling",
    icon: "🛒",
    color: "bg-[#2DCAC0]",
    height: "h-[320px]",
  },
  {
    number: "5",
    title: "Performance Tracking",
    icon: "✔️",
    color: "bg-[#7ED1D1]",
    height: "h-[350px]",
  },
];

const sections = [
  {
    name: "Business gains",
    link: "marketing-gains",
  },
  {
    name: "Development process",
    link: "content-process",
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

export default function AIContentCreation() {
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
          AI Content Creation
        </h1>
        <p className="text-white max-w-7-xl text-xl m-4 z-20">
          Create more, faster, and better — with AI at your side
        </p>
      </div>
      <div className="lg:grid-cols-4 lg:grid px-j0 lg:px-44">
        <div className="lg:col-span-1 hidden lg:block">
          <div className="sticky top-20 py-32 space-y-4 pl-12">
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
          <div className="pt-44" id="content-process">
            <img
              className="lg:rounded-3xl lg:px-0 px-4"
              src="/aiContentCreationDevProcess.jpeg"
              alt="ai marketing development process"
            />
          </div>
          <TechnologiesOffer technologies={technologies} offers={offers} />
          <section className="py-16 lg:py-24" id="faq">
            <div className="zapier-container bg-zapier-offwhite pt-8 rounded-3xl">
              <div className="text-center py-4 lg:py-0">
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
                              <div className="p-4 px-8 w-[80vw] text-wrap lg:w-full">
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
                    Need content that actually moves the needle?
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Let’s build a content engine that works while you sleep.
                  </p>
                </div>
                <button
                  aria-label="Schedule a call"
                  className="zapier-btn-primary"
                >
                  Book Your Free Discovery Call
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
