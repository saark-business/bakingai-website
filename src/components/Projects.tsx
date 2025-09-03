"use client";
import { TypewriterEffect } from "./ui/typewriter-effect";
import Marquee from "react-fast-marquee";
const projects = [
  {
    heading: "BuddyDev",
    subHeading: "Content Marketing - Backlinks - Outreach",
    photo: "buddyDev.png",
  },
  {
    heading: "IICNS",
    subHeading: "Website Optimization - SEO - Content Marketing",
    photo: "IICNS.png",
  },
  {
    heading: "Dayco",
    subHeading: "Link Building - Marketing Strategy",
    photo: "dayco.jpeg",
  },
  {
    heading: "Mailvio",
    subHeading: "SEO - Content Marketing - Backlinks",
    photo: "/mailvio.png",
  },
  {
    heading: "Quantum QAI",
    subHeading: "Data: Dashboards & Reporting",
    photo: "/QAi.jpg",
  },
  {
    heading: "Decofur",
    subHeading: "E-Commerce SEO - Conversion e",
    photo: "/decofur.png",
  },
];

const words = [
  {
    text: "Projects,",
    className: "text-zapier-blue zapier-heading-xl",
  },
  {
    text: "We",
    className: " zapier-heading-xl ",
  },
  {
    text: "Are",
    className: " zapier-heading-xl ",
  },
  {
    text: "Proud",
    className: "zapier-heading-xl ",
  },
  {
    text: "of",
    className: "zapier-heading-xl ",
  },
];

export function Projects() {
  return (
    <section className="py-16 md:py-24">
      <div className="zapier-container">
        <div className="text-center mb-16">
          <h2 className=" mb-2 ">
            <TypewriterEffect words={words} />
          </h2>
        </div>
        <div className="py-4">
          <Marquee>
            <img src="/logos/QAI.png" alt="" />
            <img src="/logos/buddyDev.png" alt="" />
            <img src="/logos/decofur.png" alt="" />
            <img src="/logos/iicns.png" alt="" />
            <img sizes="20" src="/logos/mailVio.png" alt="" />
            <img src="/logos/dayCo.png" alt="" />
          </Marquee>
        </div>
        <div className="py-4">
          <Marquee direction="right">
            <img src="/logos/artisa.png" alt="" />
            <img src="/logos/enso.png" alt="" />
            <img src="/logos/homeopathy.png" alt="" />
            <img src="/logos/koolFashion.png" alt="" />
            <img className="h-16" src="/logos/prabhasLaw.png" alt="" />
            <img src="/logos/decofur.png" alt="" />
            <img src="/logos/SolidHook.png" alt="" />
          </Marquee>
        </div>
        <div className="py-4">
          <Marquee>
            <img src="/logos/rentPost.png" alt="" />
            <img src="/logos/SolidHook.png" alt="" />
            <img src="/logos/speakBiits.png" alt="" />
            <img className="h-12" src="/logos/tempcon.png" alt="" />
            <img src="/logos/tridhiyaTech.png" alt="" />
            <img src="/logos/decofur.png" alt="" />
            <img src="/logos/iicns.png" alt="" />
          </Marquee>
        </div>
      </div>
    </section>
  );
}
