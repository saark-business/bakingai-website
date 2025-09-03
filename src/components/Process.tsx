"use client";
import { Database, BarChart3, Target, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { TypewriterEffect } from "./ui/typewriter-effect";

const steps = [
  {
    icon: Database,
    title: "Data Collection and Integration",
    description:
      "Collect data from various sources and integrate and consolidate data into a unified system.",
    iconColor: "bg-zinc-700",
  },
  {
    icon: BarChart3,
    title: "Data Analysis and Segmentation",
    description:
      "Use statistical and machine learning techniques to analyze the data, uncover patterns, and identify key insights.",
    iconColor: "bg-zinc-700",
  },
  {
    icon: Target,
    title: "Personalized Marketing Strategies",
    description:
      "Create personalized marketing strategies tailored to each target customer segment & business market trends.",
    iconColor: "bg-zinc-700",
  },
  {
    icon: TrendingUp,
    title: "Performance measurement and optimization",
    description:
      "Tracking key performance indicators (KPIs) and analyzing the results to continuously optimize marketing strategies based on data-driven insights.",
    iconColor: "bg-zinc-700",
  },
];

const words = [
  {
    text: "Our",
    className: "text-zapier-blue zapier-heading-xl",
  },
  {
    text: "Process",
    className: "text-zapier-blue zapier-heading-xl",
  },
];

export function Process() {
  return (
    <section className="py-12 md:py-24 bg-zapier-offwhite">
      <div className="zapier-container  rounded-3xl w-[100vw]">
        <div className="text-center lg:py-8 mb-16">
          <h2 className="mb-6 inline ">
            <TypewriterEffect words={words} />
          </h2>
          <p className="zapier-paragraph max-w-3xl mx-auto mt-4">
            We work at the intersection of strategy, creativity, and technology
            to help our clients digitally reinvent their businesses.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5 }}
                  key={index}
                  className="group"
                >
                  <div className="backdrop-blur-sm rounded-2xl py-4 h-full transition-all duration-300 hover:bg-blue-500/20">
                    <div className="flex flex-col lg:justify-center items-center group-hover:scale-110 transition-transform duration-300 pt-6 w-full lg:w-full">
                      <div
                        className={`w-12 h-12 ${step.iconColor} rounded-xl flex items-center justify-center mb-6 `}
                      >
                        <IconComponent
                          className={`w-6 h-6 text-zapier-offwhite`}
                        />
                      </div>
                      <div className="w-[80%] text-center px-2 ">
                        <h3 className=" text-md font-semibold mb-8 leading-tight">
                          {step.title}
                        </h3>
                        <p className=" text-sm leading-relaxed ">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
