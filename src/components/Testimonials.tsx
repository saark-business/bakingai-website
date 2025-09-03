"use client";
import Image from "next/image";
import { TypewriterEffect } from "./ui/typewriter-effect";
import { motion } from "motion/react";

const testimonials = [
  {
    content:
      "BakingAI's AI marketing services transformed our approach to customer engagement. Their predictive analytics have helped us target the right customers at the right time, boosting our sales by 30%! Commendable job done!",
    author: "Ishita Gupta",
    position: "CEO, Decofur",
  },
  {
    content:
      "BakingAI has transformed our online presence! Their AI-driven SEO strategies have significantly boosted our search rankings, bringing in more organic traffic than ever before. Highly recommend their services!",
    author: "Lesley VanDeventer-Witt",
    position: "Life Energy Renewed",
  },
  {
    content:
      "Thanks to BakingAI, our website's visibility has skyrocketed. Their expertise in AI SEO is unparalleled, and we've seen a remarkable increase in leads and conversions. We couldn't be happier!",
    author: "Brajesh Singh",
    position: "Founder, BuddyDev",
  },
  {
    content:
      "The personalized marketing strategies developed by BakingAI have made a massive impact on our brand. Their data-driven approach ensures every Etsy store hits the mark. We've seen incredible results!",
    author: "Shaleen",
    position: "Small Business Owner, Taste of Leather",
  },
  {
    content:
      "BakingAI's expertise in marketing ROI optimization is outstanding. Their AI tools have helped us maximize our budget and achieve a higher return on investment. We're thrilled with the results!",
    author: "Soumo Roy",
    position: "Marketing Director, Tempcon",
  },
  {
    content:
      "The custom dashboards and reporting tools provided by BakingAI are a game-changer for our business. We now have real-time insights into our marketing performance, enabling us to make data-driven decisions. Highly recommend it!",
    author: "Alfredo Lacosta",
    position: "Quantum QAI",
  },
];

const words = [
  {
    text: "First",
    className: " zapier-heading-xl",
  },
  {
    text: "impression,",
    className: " zapier-heading-xl",
  },
  {
    text: "Our",
    className: " text-zapier-blue zapier-heading-xl",
  },
  {
    text: "Clients",
    className: "text-zapier-blue zapier-heading-xl",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <div className="zapier-container">
        <div className="text-center mb-16">
          <h2 className="zapier-heading-lg mb-6 inline ">
            <TypewriterEffect words={words} />
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5 }}
              className=" p-10 rounded-md relative border  bg-zapier-offwhite"
            >
              <div className="mb-6">
                <Image
                  src={"https://ext.same-assets.com/2094157027/322207032.svg"}
                  alt={"quote"}
                  width={80}
                  height={20}
                  className="h-6 w-auto opacity-95"
                />
              </div>
              <div className="h-full">
                <blockquote className=" flex-grow justify-between flex-col items-center">
                  <div>
                    <p className="text-sm text-zapier-dark opacity-95 italic">
                      "{story.content}"
                    </p>
                  </div>
                  <div>
                    <footer className="mt-4 font-bold opacity-80 text-zapier-dark ">
                      {story.author}
                    </footer>
                    <footer className="text-zapier-darker text-sm opacity-80">
                      {story.position}
                    </footer>
                  </div>
                </blockquote>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
