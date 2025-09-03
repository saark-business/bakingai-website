"use client";

import { Target, ChartColumn, BotMessageSquare, Merge } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const aiTasks = [
  {
    title: "AI Marketing Strategy",
    icon: Target,
  },
  {
    title: "Predictive Analytics",
    icon: ChartColumn,
  },
  {
    title: "AI-Powered Chatbots",
    icon: BotMessageSquare,
  },
  {
    title: "GPT Integrations",
    icon: Merge,
  },
];

const useCases = [
  {
    title: "Lead Generation",
  },
  {
    title: "Customer Segmentation",
  },
  {
    title: "Content Optimization",
  },
  {
    title: "Personalized Marketing",
  },
  {
    title: "Sentiment Analysis",
  },
  {
    title: "Customer Support",
  },
  {
    title: "Market Research",
  },
  {
    title: "Competitor Analysis",
  },
  {
    title: "Sales Forecasting",
  },
  {
    title: "Customer Retention",
  },
  {
    title: "Pricing Optimization",
  },
  {
    title: "Product Recommendations",
  },
  {
    title: "Research leads",
  },
  {
    title: "Email Marketing",
  },
  {
    title: "Social Media Analysis",
  },
];

export function AIResultsSection() {
  const [count, setCount] = useState(0);
  const targetCount = 216105771;
  const counterRef = useRef(null);
  const [inView, setInView] = useState(false);

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Counter animation
  useEffect(() => {
    if (inView) {
      const duration = 2000; // 2 seconds
      const steps = 50;
      const increment = Math.floor(targetCount / steps);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= targetCount) {
          clearInterval(timer);
          setCount(targetCount);
        } else {
          setCount(current);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [inView]);

  // Intersection observer to trigger animation when section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-24">
      <div className="zapier-container">
        <div className="text-center mb-16">
          <h2 className="zapier-heading-lg  mb-4">
            Proven AI Marketing Results
          </h2>
          <h3 className="zapier-heading-sm text-gray-600">
            Driving Growth Through Intelligent Solutions
          </h3>
        </div>

        {/* Counter Section */}
        <div
          ref={counterRef}
          className="bg-zapier-blue text-white rounded-lg p-8 mb-16"
        >
          <div className="flex flex-col items-center">
            <div className="text-3xl md:text-5xl font-bold mb-6 text-white">
              {formatNumber(count)}
            </div>
            <p className="text-lg text-center">
              At Baking AI, we combine cutting-edge artificial intelligence with
              proven marketing strategies to deliver exceptional results for
              businesses of all sizes.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <p className="zapier-paragraph  text-center max-w-3xl mx-auto mb-12">
            BakingAI is where innovators put AI to work. Connect AI directly to
            your workflows, build your own agents, and actually deliver on your
            AI strategy.
          </p>

          {/* AI Tasks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiTasks.map((task, index) => {
              const Icon = task.icon;
              return (
                <div
                  key={index}
                  className="bg-white flex p-6 rounded-lg shadow-sm"
                >
                  <Icon className="mx-4" />
                  <h3 className="font-semibold text-zapier-dark">
                    {task.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>

        {/* Use Cases Cloud */}
        <div className="flex flex-wrap lg:justify-center justify-evenly gap-3">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-white py-2 px-4 rounded-full border border-gray-200 text-zapier-dark hover:text-zapier-blue hover:border-zapier-blue transition-colors"
            >
              {useCase.title}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
