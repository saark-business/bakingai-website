"use client";
import BusinessGains from "@/components/businessGains";
import TechnologiesOffer from "@/components/TechnologiesOffer";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";
import Link from "next/link";

const gainsHeading = "How Our AI Marketing Services Can Accelerate Your Growth";
const gainsDesc = [
  "Most marketing teams are stuck juggling manual tasks, fragmented tools, and endless A/B testing that rarely leads to real insight. AI changes that.",
  "At Baking AI, we use machine learning to transform your marketing strategy into a data-driven, automated system that works smarter and faster than any human team could on its own.",
];

const gainsCards = [
  {
    title: "Smarter audience targeting",
    paragraphs: [
      "Most businesses waste ad spend targeting the wrong people. You think you’re reaching your ideal customer but the data says otherwise. Manual segmentation isn’t just outdated, it’s ineffective.",
      "Our AI-driven audience targeting uses real-time behavioral data, purchase history, and predictive models to pinpoint exactly who’s most likely to convert. We go way beyond demographics, identifying patterns and micro-segments that traditional tools miss.",
      "You reach the right people, at the right time, with the right message every time. That means less wasted spend, higher conversion rates, and more efficient campaigns that actually move the needle.",
    ],
  },
  {
    title: "Automated A/B testing and campaign optimization",
    paragraphs: [
      "Traditional A/B testing is slow, manual, and often inconclusive. By the time you finish testing one version, the market’s already shifted.",
      "We use machine learning to run intelligent, real-time experiments across your campaigns. Our system tests headlines, creatives, CTAs, and targeting variations simultaneously automatically promoting what works and killing what doesn’t.",
      "You don’t just test faster, you optimize continuously. That means smarter decisions, lower acquisition costs, and campaigns that get better while you sleep.",
    ],
  },
  {
    title: "Predictive analytics for better budget allocation",
    paragraphs: [
      "Most businesses guess when it comes to where and how to spend their marketing budget. That guesswork leads to wasted spending and missed opportunities.",
      "Our predictive analytics engine uses historical performance, seasonal trends, and real-time data to forecast ROI across every channel. We show you where to spend more, where to pull back, and what outcomes to expect before you even launch.",
      "No more overspending on underperforming channels. You get a data-backed budget strategy that maximizes impact and minimizes waste helping you scale faster with less risk.",
    ],
  },
  {
    title: "Personalized ad creatives and email content",
    paragraphs: [
      "Generic ads and emails don’t convert. Your audience expects personalization and your team doesn’t have time to manually tailor every message.",
      "Our AI generates high-performing ad copy and email content based on customer behavior, preferences, and buying stage. It adjusts tone, timing, and messaging for different segments automatically.",
      "What you get: better engagement, more clicks, and a noticeable lift in conversions, all without adding to your team’s workload. You send smarter messages that feel personal, at scale.",
    ],
  },
  {
    title: "Performance-driven social media strategies",
    paragraphs: [
      "Posting randomly or chasing trends won’t grow your brand. Without strategy and data, social media becomes a time sink that doesn’t pay off.",
      "We design AI-powered strategies that analyze your audience behavior, content performance, and competitor activity to build a social calendar that actually works.",
      "We automate content scheduling, optimize post timing, and even suggest formats and topics proven to drive engagement in your niche.",
      "You post less but get more results, more reach, better engagement, and consistent growth across platforms.",
    ],
  },
  {
    title: "Real-time data insights and reporting",
    paragraphs: [
      "Too many businesses fly blind when it comes to marketing performance. You wait days or weeks for reports that are already outdated by the time you get them.",
      "No fluff, no vanity metrics. Just clear, actionable insights that help you pivot fast and double down on what works.",
      "You get control, clarity, and the confidence to scale smarter without needing a data science degree.",
    ],
  },
];

const technologies = [
  {
    type: "Frameworks / Libraries / Platforms / Software",
    subTechs: [
      {
        name: "ML flow",
        desc: "To track marketing model performance and streamline lifecycle management.",
      },
      {
        name: "Kedro",
        desc: "For building modular pipelines for data ingestion and campaign logic.",
      },
      {
        name: "Facebook Prophet",
        desc: "For time-series forecasting of campaign performance.",
      },
      {
        name: "TensorFlow / PyTorch",
        desc: "For deep learning-based audience behavior models.",
      },
      {
        name: "Google Ads API / Meta Marketing API",
        desc: "Direct integration with ad platforms for smart bidding and creative rotation.",
      },
      {
        name: "Snowflake / BigQuery",
        desc: "Scalable data warehousing to handle complex customer data at scale.",
      },
    ],
  },
];

const offers = [
  {
    name: "AI Marketing Strategy Consulting",
    desc: "We help you rethink how marketing should work building systems that learn, adapt, and optimize on their own. Custom strategies mapped to real KPIs.",
  },
  {
    name: "Campaign Automation & Optimization",
    desc: "Automated ad campaigns, emails, and social media posts that evolve based on real-time performance. Stop guessing. Start improving.",
  },
  {
    name: "Audience Intelligence & Segmentation",
    desc: "We use AI to break down your customer base into behavior-driven segments so you can target smarter and waste less.",
  },
  {
    name: "Predictive Analytics for Marketing",
    desc: "Forecast campaign performance, predict customer lifetime value, and adjust spend before problems show up.",
  },
  // {
  //   name: "Personalized Content Generation",
  //   desc: "AI-generated emails, ad copy, and headlines customized for different segments to boost clicks, opens, and conversions.",
  // },
];

const faqs = [
  {
    question: "What is AI Marketing?",
    answer:
      "AI marketing uses machine learning and data analysis to automate, optimize, and personalize campaigns across digital channels.",
  },
  {
    question: "What are the benefits of AI Marketing for businesses?",
    answer:
      "Faster decisions, higher ROI, more accurate targeting, and real-time adaptability all while reducing manual workload.",
  },
  {
    question: "How does AI Marketing work?",
    answer:
      "AI tools analyze historical data, track real-time performance, and continuously adjust messaging, bidding, and targeting for better outcomes.",
  },
  {
    question: "What kind of data is required?",
    answer:
      "CRM data, website analytics, ad platform performance, email engagement metrics any behavioral or transactional data helps.",
  },
  {
    question: "Is AI Marketing only for large companies?",
    answer:
      "No. We build scalable solutions for startups, mid-size businesses, and enterprises. The tech fits your size.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a discovery call with our team. We’ll evaluate your current marketing stack and outline an AI roadmap tailored to your goals.",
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

export default function AIMarketingServices() {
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
          AI Marketing Services
        </h1>
        <p className="text-white max-w-7-xl text-xl m-4 z-20">
          Smarter campaigns, sharper results — powered by AI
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
              src="/aiMarketingDevProcess.jpeg"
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
                    Need content that actually moves the needle?
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Let’s talk about building a content engine that works while
                    you sleep.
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
