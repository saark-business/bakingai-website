"use client";
import BusinessGains from "@/components/businessGains";
import TechnologiesOffer from "@/components/TechnologiesOffer";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";
import Link from "next/link";

const gainsHeading =
  "How Our Product Development Services Can Augment Your Business?";
const gainsDesc = [
  "At Baking AI, we transform your ideas into impactful digital products that drive growth and innovation. Our approach goes beyond building software; we focus on creating scalable, user-centric solutions that solve real business challenges.",
  "Whether it’s a brand-new application or evolving an existing product, we deliver solutions that position your business for sustainable success.",
];

const gainsCards = [
  {
    title: "Faster Time-to-Value",
    paragraphs: [
      "Many businesses lose momentum waiting months for a finished product, only to realize the market has shifted. The result? Missed opportunities and wasted budgets. At Baking AI, we cut through that delay with lean MVP development.",
      "We build fast, functional versions of your product that get into real users’ hands quickly. This allows you to validate assumptions, collect feedback, and refine with purpose instead of guessing.",
      "By focusing on essential features first, you save time, reduce upfront costs, and get an early advantage in the market. Our approach ensures your product evolves with evidence, not opinion accelerating business growth while minimizing wasted effort.",
    ],
  },
  {
    title: "Lower Delivery Risk",
    paragraphs: [
      "Enterprises often face stalled projects, ballooning timelines, and solutions that never quite launch. The core issue? High-risk, all-at-once delivery. Baking AI solves this with an incremental approach to small, testable builds that show visible progress every week.",
      "This model keeps stakeholders aligned, surfaces problems early, and ensures that changes never derail the project. Instead of gambling months of investment on a single release, you steadily reduce risk while building confidence.",
      "The result is a product pipeline that is predictable, transparent, and far more resilient. You save valuable time, cut rework costs, and move forward with confidence driving business growth with steady, tangible progress.",
    ],
  },
  {
    title: "User-First Outcomes",
    paragraphs: [
      "Too many businesses launch products that look good on paper but flop with users because real feedback was never baked in. Skipping user research, prototypes, and usability testing is the fastest path to failure.",
      "Baking AI makes user validation a non-negotiable step in product development. We start with research, design prototypes, and run usability tests early to ensure every feature delivers value where it counts with your customers.",
      "By aligning product design with actual user needs, you avoid wasted features, improve adoption rates, and create experiences people love. The payoff? Faster time-to-market, stronger engagement, and a direct path to business growth.",
    ],
  },
  {
    title: "Built to Scale",
    paragraphs: [
      "Many businesses hit roadblocks when their product finally succeeds, sudden growth causes crashes, downtime, and technical debt. The problem isn’t demand; it’s a system that wasn’t built to scale. Baking AI solves this from day one with clean architecture, cloud-native platforms, and performance budgets built into the foundation.",
      "This means your product won’t just survive growth, it will thrive with it. Our scalable approach ensures that adding more users, features, or regions doesn’t require painful rebuilds. Instead of fighting fires, your team stays focused on innovation and expansion. With us, you gain stability, save time, and unlock sustainable business growth.",
    ],
  },
  {
    title: "AI-Ready",
    paragraphs: [
      "Businesses often realize too late that their product can’t support AI features, leaving them stuck with costly rebuilds. Without a clear data strategy or integration path, AI becomes an afterthought instead of a growth driver.",
      "Baking AI builds every product with intelligence in mind, even if you don’t need it today. We create clean data pipelines, define integration points, and prepare your architecture to adopt AI smoothly when the time is right.",
      "This future-proofing means you’ll never face painful rework when you decide to add predictive analytics, chatbots, or automation. The benefit is simple: faster adoption, lower costs, and business growth powered by intelligent insights.",
    ],
  },
  {
    title: "Cost Control",
    paragraphs: [
      "Product development often spirals out of budget because businesses lack visibility into where time and money are spent. Hidden costs, scope creep, and unclear estimates quickly drain resources.",
      "Baking AI fixes this with a transparent delivery model. From the start, you see clear estimates, track progress, and know exactly what each stage will cost. No surprises, no hidden risks, just measurable value delivered in controlled increments.",
      "By managing scope tightly and prioritizing what matters most, we help you invest smarter and stretch every dollar. The result: predictable budgets, faster ROI, and stronger business growth without financial strain.",
    ],
  },
];

const technologies = [
  {
    type: "Frameworks",
    subTechs: [
      {
        name: "React, Angular, Vue.js (Frontend)",
        desc: "",
      },
      {
        name: "Spring Boot, Django, Node.js (Backend)",
        desc: "",
      },
    ],
  },
  {
    type: "Software & Platforms",
    subTechs: [
      {
        name: "AWS, Azure, Google Cloud",
        desc: "",
      },
      {
        name: "Docker, Kubernetes for containerization & orchestration",
        desc: "",
      },
    ],
  },
  {
    type: "Libraries & Tools",
    subTechs: [
      {
        name: "TensorFlow, PyTorch (for AI-driven features)",
        desc: "",
      },
      {
        name: "MLflow, Kedro (for MLOps if AI integration is required)",
        desc: "",
      },
      {
        name: "GitHub, GitLab CI/CD for DevOps automation",
        desc: "",
      },
    ],
  },
];

const offers = [
  {
    name: "Custom Software Development",
    desc: "End-to-end development of scalable web and mobile applications tailored to your business needs",
  },
  {
    name: "AI-Powered Product Development",
    desc: "Infuse intelligence into your products with chatbots, recommendation engines, or predictive features.",
  },
  {
    name: "MVP Development",
    desc: "Build and launch minimum viable products quickly to test ideas in the market and reduce risks",
  },
  {
    name: "Product Modernization",
    desc: "Upgrade legacy systems with modern architectures, cloud migration, and improved performance",
  },
];

const faqs = [
  {
    question: "What industries do you build products for?",
    answer:
      " We work across multiple industries including healthcare, finance, retail, logistics, and education",
  },
  {
    question: "How long does it take to build a product?",
    answer:
      "Timelines depend on complexity. An MVP can be delivered in 8–12 weeks, while enterprise products may take longer.",
  },
  {
    question: "Do you also handle post-launch support?",
    answer:
      "Yes. We provide continuous monitoring, updates, and optimization to keep your product performing at its best.",
  },
  {
    question: "Can you integrate AI into products?",
    answer:
      "Absolutely. Our expertise lies in embedding AI models for personalization, automation, and advanced analytics",
  },
  {
    question: "Do you help with scaling products globally?",
    answer:
      "Yes, we design with scalability in mind from infrastructure to multi-language and multi-region support.",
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

export default function ProductDevelopment() {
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
              src="/productDevProcess.png"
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
                    Let’s turn your idea into a product that delivers measurable
                    impact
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
