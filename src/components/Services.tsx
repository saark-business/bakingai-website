"use client";
import {
  Bot,
  Brain,
  Target,
  Search,
  Blocks,
  CircleFadingArrowUp,
} from "lucide-react";
import { motion } from "motion/react";
import { TypewriterEffect } from "./ui/typewriter-effect";
import Link from "next/link";

const services = [
  {
    title: "AI Content Creation",
    icon: <Brain className="w-8 h-8 " />,
    content:
      " We leverage AI to generate intelligent, SEO-optimized blogs and articles at scale, enhancing visibility through keyword-focused content that drives engagement and organic growth.",
    link:"/solutions/ai-content-creation"
  },
  {
    title: "AI Marketing",
    icon: <Target className="w-8 h-8 " />,
    content:
      " Our AI-driven marketing solutions automate campaigns using machine learning, enabling smarter A/B testing, predictive analytics, and performance-optimized email, ad, and social media strategies.",
    link:"/solutions/ai-marketing-services"
  },
  {
    title: "Generative AI Strategy",
    icon: <Bot className="w-8 h-8 " />,
    content:
      " We develop custom GPT models and integrate AI-powered chatbots, assistants, and workflows to streamline operations and fuel creative, data-driven innovation across your business.",
    link:"/solutions/generative-ai"
  },
  {
    title: "Answer Engine Optimization (AEO)",
    icon: <Search className="w-8 h-8 " />,
    content:
      " Our AEO strategies focus on structured content optimized for SERP features, combining AI-driven keyword planning with automated content creation, analytics, and voice search readiness to boost discoverability.",
    link:"/solutions/sxo"
  },
  {
    title: "Product Development",
    icon: <Blocks className="w-8 h-8 " />,
    content:
      " We design and build innovative software solutions tailored to your business goals, turning ideas into impactful digital products.",
    link:"/solutions/product-development"
  },
  {
    title: "Product Optimization",
    icon: <CircleFadingArrowUp className="w-8 h-8 " />,
    content:
      " We enhance and evolve existing products through intelligent updates, driving performance, scalability, and sustained growth.",
    link:"/solutions/product-optimisations"
  },
];

export function Services() {
  return (
    <section className="py-16 md:py-24">
      <div className="zapier-container">
        <div className="text-center mb-16">
          <h2 className=" mb-6">
            <TypewriterEffect
              words={[
                {
                  text: "Services",
                  className: "text-zapier-blue zapier-heading-xl",
                },
              ]}
            />
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto mt-4">
            What can we do for you?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5 }}
            >
              <Link href={service.link} className="cursor-pointer">
              <div className=" bg-zapier-offwhite hover:-rotate-6 hover:z-20  hover:bg-zapier-blue transition-all duration-300 hover:shadow-lg lg:h-full p-10 rounded-lg relative overflow-hidden group">
                <div className="relative z-10 group-hover:text-white">
                  <div className="pb-4  w-full">
                    <div className="flex items-center gap-3 mb-3 text-center justify-center">
                      {service.icon}
                      <div className="text-xl group-hover:text-white font-semibold text-gray-900">
                        {service.title}
                      </div>
                    </div>
                  </div>
                  <div className="group-hover:text-white text-center px-2 text-sm flex justify-center h-full items-center">
                    <div>{service.content}</div>
                  </div>
                </div>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center ">
          <button className=" zapier-btn-primary ">Request a Demo</button>
        </div>
      </div>
    </section>
  );
}
