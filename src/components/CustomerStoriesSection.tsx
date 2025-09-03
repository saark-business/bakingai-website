"use client"
import Link from "next/link";
import { motion } from "motion/react";

const customerStories = [
  {
    logo: "https://ext.same-assets.com/2094157027/3275288904.svg",
    company: "TechInnovate",
    quote:
      "Baking AI transformed our marketing approach with predictive analytics that increased our conversion rates by 45%.",
    author: "Rahul Sharma, CMO at TechInnovate",
    stats: [
      { number: "45%", text: "increase in conversion rates" },
      { number: "3x", text: "ROI on marketing spend" },
    ],
    link: "/case-studies/techinnovate",
  },
  {
    logo: "https://ext.same-assets.com/2094157027/3272116947.svg",
    company: "GlobalRetail",
    quote:
      "The AI-powered chatbot solution from Baking AI revolutionized our customer service and lead generation process.",
    author: "Priya Patel, Digital Marketing Director at GlobalRetail",
    stats: [
      { number: "₹2.5Cr", text: "additional revenue generated" },
      { number: "67%", text: "reduction in customer service costs" },
    ],
    link: "/case-studies/globalretail",
  },
  {
    logo: "https://ext.same-assets.com/2094157027/322207032.svg",
    company: "FinSecure",
    quote:
      "Baking AI's NLP solutions helped us analyze customer feedback at scale and identify key improvement areas.",
    author: "Vikram Mehta, Customer Experience Head at FinSecure",
    stats: [
      { number: "10,000+", text: "customer interactions analyzed monthly" },
      { number: "28%", text: "improvement in customer satisfaction scores" },
    ],
    link: "/case-studies/finsecure",
  },
];

export function CustomerStoriesSection() {
  return (
    <section className="py-16 md:py-24 bg-zapier-offwhite">
      <div className="zapier-container">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-zapier-dark text-white rounded-full text-sm font-medium mb-4">
            SUCCESS STORIES
          </div>
          <h2 className="zapier-heading-lg">
            Trusted by Leading Indian Businesses
          </h2>
          <p className="zapier-paragraph max-w-3xl mx-auto mt-4">
            See how companies across industries are leveraging our AI marketing
            solutions to drive growth.
          </p>
        </div>

        {/* Customer Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {customerStories.map((story, index) => (
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5 }}
              key={index}
              className="bg-white rounded-lg p-6 shadow-md flex flex-col h-full"
            >
              <blockquote className="mb-6 flex-grow">
                <p className="text-lg font-medium text-zapier-dark italic">
                  "{story.quote}"
                </p>
                <footer className="mt-4 text-sm text-zapier-dark opacity-80">
                  {story.author}
                </footer>
              </blockquote>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {story.stats.map((stat, statIndex) => (
                  <div key={statIndex}>
                    <div className="text-2xl font-bold text-zapier-blue">
                      {stat.number}
                    </div>
                    <div className="text-sm text-zapier-dark">{stat.text}</div>
                  </div>
                ))}
              </div>

              <Link
                href={story.link}
                className="text-zapier-blue font-semibold hover:underline mt-auto"
              >
                Read full case study
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/case-studies" className="zapier-btn-primary">
            View all case studies
          </Link>
        </div>
      </div>
    </section>
  );
}
