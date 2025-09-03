"use client";
import BusinessGains from "@/components/businessGains";
import TechnologiesOffer from "@/components/TechnologiesOffer";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";
import Link from "next/link";

const gainsHeading =
  "How Our Generative AI Strategy Can Transform Your Business";
const gainsDesc = [
  "At Baking AI, we help companies unlock the real potential of Generative AI. From custom GPT models to intelligent chatbots and AI-driven workflows, our strategies aren’t just about automation, they’re about creating new ways to scale, innovate, and connect with customers.",
  "By aligning advanced AI capabilities with your business goals, we give you tools that adapt, learn, and grow with your organization. The result: higher efficiency, reduced costs, and new opportunities for innovation.",
];

const gainsCards = [
  {
    title: "Build Intelligent Chatbots and Assistants",
    paragraphs: [
      "Most businesses struggle with mounting customer queries, long response times, and rising support costs. Scaling human teams alone can’t keep up. That’s where our intelligent chatbots and AI assistants step in.",
      "Built on advanced language models, they handle routine questions, resolve common issues, and even support internal operations like HR requests or IT troubleshooting. Customers get instant answers, employees save hours, and your business cuts overhead without sacrificing service quality.",
      "By automating frontline interactions, you free up human teams for higher-value tasks while maintaining a consistent, 24/7 support experience. The result: faster response times, improved satisfaction, and measurable growth without the strain of expanding headcount.",
    ],
  },
  {
    title: "Automate Repetitive Tasks with AI-Powered Workflows",
    paragraphs: [
      "Repetitive, manual tasks drain time and energy from your team. From data entry and scheduling to report generation and routine approvals, these bottlenecks eat into productivity and stall growth.",
      "Our AI-powered workflows eliminate this friction by automating the repetitive work that slows businesses down. We design intelligent systems that execute tasks with precision, integrate across tools you already use, and scale effortlessly as demand grows.",
      "Your employees can redirect their focus toward strategy and creative problem-solving instead of mindless busywork. The payoff is clear: streamlined operations, faster turnaround, and greater efficiency that directly fuels business growth while cutting costs.",
    ],
  },
  {
    title: "Generate Tailored Content and Marketing Assets at Scale",
    paragraphs: [
      "The pressure to publish fresh, relevant content never stops. Businesses often fall behind, struggling to keep pace with blogs, emails, ads, and social posts that actually resonate with their audience. Our Generative AI solutions solve this by producing high-quality, tailored marketing assets at scale.",
      "Whether it’s SEO-driven articles, engaging ad copy, or personalized email campaigns, the output is consistent, on-brand, and fast. No more missed deadlines or gaps in your content strategy. With AI shouldering the production load, your team can focus on creativity and strategy. The result: content that drives engagement, saves time, and accelerates growth without inflating costs.",
    ],
  },
  {
    title: "Streamline Decision-Making with AI-Driven Insights",
    paragraphs: [
      "Leaders often face an overwhelming flood of data but lack the clarity to make fast, confident decisions. Sifting through spreadsheets and reports delays action and leaves opportunities untapped.",
      "Our AI-driven insights change that. By analyzing data in real time, our models detect patterns, surface trends, and provide actionable recommendations you can trust. Decisions that once took weeks of analysis can be made in hours or minutes backed by accurate, AI-generated intelligence.",
      "You move quicker, reduce guesswork, and align strategies with real market signals. That speed and precision free your business to grow smarter and faster while staying ahead of the competition.",
    ],
  },
  {
    title: "Enable Hyper-Personalization for Customer Engagement",
    paragraphs: [
      "Generic customer experiences are no longer enough. Businesses that can’t personalize interactions risk losing loyalty and relevance. Our Generative AI tools bring hyper-personalization within reach. From dynamic product recommendations to individualized content and tailored messaging, we help you connect with customers on a one-to-one level at scale.",
      "By leveraging behavior data and predictive modeling, your brand delivers experiences that feel personal, timely, and valuable whether it’s in marketing campaigns, e-commerce, or customer service. The outcome is stronger engagement, higher conversions, and greater retention. All while saving time and effort through automated intelligence that keeps pace with customer expectations.",
    ],
  },
  {
    title: "Fuel Product Innovation through Generative Design and Ideation",
    paragraphs: [
      "Product development teams often struggle to keep innovation flowing while balancing time, resources, and market demands. Traditional brainstorming and design cycles can be slow, repetitive, and costly. Our Generative AI solutions accelerate innovation by producing new design concepts, prototypes, and ideas at scale. ",
      "AI explores possibilities humans might miss, testing variations and surfacing viable options in a fraction of the time. This empowers teams to experiment more, validate faster, and bring better products to market sooner. By reducing time-to-market and cutting wasted effort, you gain a competitive edge turning innovation into a consistent growth engine for your business.",
    ],
  },
];

const technologies = [
  {
    type: "Frameworks & Libraries",
    subTechs: [
      {
        name: "Hugging Face Transformers",
        desc: "for building and fine-tuning large language models.",
      },
      {
        name: "LangChain",
        desc: "for connecting LLMs with data sources and applications.",
      },
      {
        name: "OpenAI API & Azure OpenAI",
        desc: "for enterprise-ready GPT integrations.",
      },
      {
        name: "TensorFlow / PyTorch",
        desc: "for training and deploying custom models",
      },
    ],
  },
  {
    type: "Platforms & Tools",
    subTechs: [
      {
        name: "MLflow",
        desc: "for managing model lifecycle and deployment.",
      },
      {
        name: "Kedro",
        desc: "for modular, maintainable AI pipelines.",
      },
      {
        name: "Vector Databases (Pinecone, Weaviate, FAISS)",
        desc: " for semantic search and retrieval-augmented generation (RAG).",
      },
      {
        name: "Docker & Kubernetes",
        desc: "for scaling AI applications in production.",
      },
    ],
  },
];

const offers = [
  {
    name: "Generative AI Consulting",
    desc: "We help you identify the right applications for Generative AI within your business and build a roadmap for implementation.",
  },
  {
    name: "Custom GPT Development",
    desc: "From fine-tuned GPT models to domain-specific LLMs, we create AI that speaks your industry’s language.",
  },
  {
    name: "AI Assistant & Chatbot Development",
    desc: "Conversational agents designed for customer service, sales, internal knowledge bases, and more.",
  },
  {
    name: "Workflow Automation with AI",
    desc: "Intelligent workflows that cut manual processes and accelerate productivity across teams.",
  },
  {
    name: "Integration & Scaling",
    desc: "Seamless embedding of AI models into your platforms, with scalable infrastructure for growth",
  },
];

const faqs = [
  {
    question: "What is Generative AI?",
    answer:
      "Generative AI refers to models that can create text, images, audio, or even code. Instead of just analyzing data, they generate new, contextually relevant content.",
  },
  {
    question: "How can Generative AI help my business?",
    answer:
      "It can automate repetitive work, improve customer engagement, reduce costs, and create entirely new products and services.",
  },
  {
    question: "Do I need my own data to use Generative AI?",
    answer:
      "Not always. Pre-trained models like GPT can be customized with your data for better accuracy, but even out-of-the-box models can deliver strong results.",
  },
  {
    question: "Is Generative AI secure?",
    answer:
      "Yes. We follow strict data governance and security practices, ensuring sensitive information stays protected.",
  },
  {
    question: "What industries can benefit from Generative AI?",
    answer:
      "Virtually all - retail, finance, healthcare, marketing, logistics, SaaS, and more.",
  },
  {
    question: "How do I get started?",
    answer:
      "Schedule a call with us. We’ll help you identify the highest-impact areas where Generative AI can immediately add value.",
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

export default function GenerativeAI() {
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
          Generative AI
        </h1>
        <p className="text-white max-w-7-xl text-xl m-4 z-20">
          Unlock creativity and innovation with AI-driven solutions that think,
          design, and build alongside you.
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
              src="/generativeAiDevProcess.png"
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
                    Let’s talk about how AI can take your campaigns to the next
                    level.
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
