"use client";
import BusinessGains from "@/components/businessGains";
import TechnologiesOffer from "@/components/TechnologiesOffer";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";
import Link from "next/link";

const gainsHeading =
  "How Our Product Optimization Services Can Elevate Your Business?";
const gainsDesc = [
  "At Baking AI, we believe that continuous improvement is the key to sustainable growth. Our product optimization services help businesses unlock hidden potential in their existing digital products",
  "By leveraging AI and advanced analytics, we fine-tune your products to perform better, scale efficiently, and deliver more value to users. Whether it’s speeding up response times, modernizing interfaces, or aligning features with market demand, our optimization strategies ensure your products remain competitive and future-ready.",
];

const gainsCards = [
  {
    title: "Performance Enhancement",
    paragraphs: [
      "Slow, underperforming products frustrate customers and cost businesses revenue. Many companies struggle when their platforms can’t handle growing traffic or complex operations, leaving users with long load times and broken experiences",
      "Our performance enhancement service addresses these issues head-on. By optimizing code, streamlining infrastructure, and applying AI-driven monitoring, we ensure your product runs faster and more efficiently. This means fewer abandoned sessions, higher conversions, and smoother workflows.",
      " Instead of wasting hours troubleshooting performance bottlenecks, your team can focus on growth. With Baking AI, you’ll not only reclaim lost time but also create a product experience that keeps users engaged and drives business results.",
    ],
  },
  {
    title: "Scalability Improvements",
    paragraphs: [
      "Businesses often find that what worked at launch starts to collapse under pressure as demand increases. Systems crash, processes lag, and customer satisfaction plummets when scalability hasn’t been built in.",
      "Our scalability improvements service transforms fragile products into robust, future-ready platforms. We re-architect backend systems, optimize cloud usage, and implement load-balancing strategies designed to handle exponential growth. The result is a product that grows with your business instead of holding it back. By preventing costly downtime and technical debt, we save you time and protect revenue streams.",
      "With Baking AI, your product can expand effortlessly, letting you focus on capturing new opportunities and accelerating growth.",
    ],
  },
  {
    title: "Feature Upgrades",
    paragraphs: [
      "Outdated features quickly become a liability when competitors launch smarter, more intuitive solutions. Businesses often struggle with legacy systems that can’t keep pace with changing user expectations. Our feature upgrade service bridges that gap.",
      "We modernize existing functionality, introduce innovative capabilities, and align features with current market demands. Whether it’s integrating AI-driven tools, enabling automation, or improving workflow efficiency, we ensure your product delivers more value to users.",
      "Instead of investing endless hours in patchwork fixes, you gain forward-looking features that position your product as an industry leader. The result: less wasted effort, higher user adoption, and accelerated growth for your business.",
    ],
  },
  {
    title: "UX/UI Optimization",
    paragraphs: [
      "Even the most powerful product fails if users find it confusing or frustrating to navigate. Poor design and clunky interfaces drive customers away, leading to high churn and low satisfaction. Our UX/UI optimization service turns complexity into clarity.",
      "By applying human-centered design principles and AI-powered insights, we redesign workflows, simplify interactions, and enhance usability across devices.",
      "The result is an intuitive, engaging experience that keeps users coming back. Instead of losing valuable time fixing design flaws, you gain a polished product that delights customers and drives loyalty. With Baking AI, you save resources while boosting customer satisfaction and long-term business growth.",
    ],
  },
  {
    title: "Data-Driven Insights",
    paragraphs: [
      "Many businesses collect vast amounts of data but fail to translate it into actionable improvements. Without clear insights, teams guess at what to optimize, wasting time and missing opportunities.",
      "Our data-driven insights service changes that. By integrating advanced analytics, machine learning, and behavioral tracking, we uncover hidden patterns in how your product is used. This enables smarter decisions about where to invest, what to improve, and how to scale. Instead of relying on guesswork, you gain clarity backed by data.",
      "The result is time saved, smarter resource allocation, and a product that evolves in step with your customers’ needs — fueling sustainable growth.",
    ],
  },
  {
    title: "Long-Term Sustainability",
    paragraphs: [
      "Too many products are built to solve today’s problems but fail tomorrow when markets, technology, or customer expectations shift. Businesses stuck in constant rework lose time, money, and momentum.",
      "Our long-term sustainability service ensures your product adapts instead of becoming obsolete. By applying future-proof architectures, modular designs, and AI-driven forecasting, we build resilience into your product. This means lower maintenance costs, fewer disruptions, and a foundation ready to integrate emerging technologies. Instead of scrambling to rebuild every few years, your team focuses on innovation.",
      "With Baking AI, you save time, protect your investment, and create a product that supports continuous business growth.",
    ],
  },
];

const technologies = [
  {
    type: "Frameworks",
    subTechs: [
      {
        name: "React, Angular, Spring Boot, Django, Node.js",
        desc: "",
      },
    ],
  },
  {
    type: "Performance Tools",
    subTechs: [
      {
        name: "Lighthouse, GTmetrix, JMeter",
        desc: "",
      },
    ],
  },
  {
    type: "Databases",
    subTechs: [
      {
        name: "MySQL, PostgreSQL, MongoDB, Redis",
        desc: "",
      },
    ],
  },
  {
    type: "Cloud Platforms",
    subTechs: [
      {
        name: "AWS, Azure, Google Cloud",
        desc: "",
      },
    ],
  },
  {
    type: "Analytics & Monitoring",
    subTechs: [
      {
        name: "Google Analytics, Datadog, New Relic, Grafana",
        desc: "",
      },
    ],
  },
];

const offers = [
  {
    name: "Product Performance Optimization",
    desc: "Streamline speed, reliability, and scalability with AI-powered insights and monitoring.",
  },
  {
    name: "UX & Feature Enhancements",
    desc: "Redesign user flows and upgrade features to meet evolving customer needs.",
  },
  {
    name: "Cloud & Infrastructure Optimization",
    desc: "Optimize hosting, storage, and compute resources for cost savings and efficiency.",
  },
  {
    name: "Data-Driven Growth Optimization",
    desc: "Leverage predictive analytics and usage patterns to evolve your product intelligently.",
  },
];

const faqs = [
  {
    question: "What is product optimization?",
    answer:
      "It’s the process of improving an existing product’s performance, features, scalability, and usability to increase customer satisfaction and business ROI.",
  },
  {
    question: "Why is product optimization important?",
    answer:
      "Because technology and user expectations evolve quickly without optimization, products risk becoming outdated.",
  },
  {
    question: "How do you identify what to optimize?",
    answer:
      "Through a mix of performance audits, customer feedback analysis, usage analytics, and competitive benchmarking.",
  },
  {
    question: "Can optimization reduce costs?",
    answer:
      "Yes, by improving efficiency, streamlining infrastructure, and preventing expensive downtime.",
  },
  {
    question: "Is optimization a one-time process?",
    answer:
      "No, it’s ongoing. We continuously monitor and refine products to ensure they stay relevant and competitive.",
  },
  {
    question: "What kind of products can be optimized?",
    answer:
      "Web apps, mobile apps, SaaS platforms, enterprise software, and even AI-driven tools.",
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

export default function ProductOptimizations() {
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
          Product Optimization
        </h1>
        <p className="text-white max-w-7-xl text-xl m-4 z-20">
          Maximize performance, minimize costs — continuously refine your
          products for peak efficiency.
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
              src="/productOptDevProcess.png"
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
                    Ready to market smarter, not harder?
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    We’ll conduct an initial product audit and provide a
                    tailored optimization roadmap.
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
