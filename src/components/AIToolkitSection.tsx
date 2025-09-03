import Link from "next/link";
import Image from "next/image";
import { TypewriterEffect } from "./ui/typewriter-effect";

const words = [
  {
    text: "Comprehensive",
    className: "zapier-heading-lg",
  },
  {
    text: "AI",
    className: " zapier-heading-lg",
  },
  {
    text: "Marketing",
    className: " zapier-heading-lg",
  },
  {
    text: "Solutions",
    className: " zapier-heading-lg",
  },
];

export function AIToolkitSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="zapier-container">
        <div className="text-center mb-16">
          <h2 className=" mb-6">
            <TypewriterEffect words={words} />
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* AI Consulting */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="zapier-heading-md mb-3">AI Consulting</h3>
            <p className="text-zapier-dark opacity-80 mb-6">
              Strategic guidance to integrate AI into your marketing operations
              for maximum impact and ROI.
            </p>
            <Link
              href="/workflows"
              className="text-zapier-blue font-semibold hover:underline flex items-center"
            >
              Learn About GenAI Consulting
            </Link>
          </div>

          {/* Predictive Analytics */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="zapier-heading-md mb-3">Predictive Analytics</h3>
            <p className="text-zapier-dark opacity-80 mb-6">
              Harness the power of data to forecast trends, customer behavior,
              and market opportunities.
            </p>
            <Link
              href="/services/predictive-analytics"
              className="text-zapier-blue font-semibold hover:underline flex items-center"
            >
              Explore Predictive Analytics
            </Link>
          </div>

          {/* AI Chatbots */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="zapier-heading-md mb-3">AI-Powered Chatbots</h3>
            <p className="text-zapier-dark opacity-80 mb-6">
              Deploy intelligent conversational agents that engage customers and
              generate leads 24/7.
            </p>
            <Link
              href="/services/ai-chatbots"
              className="text-zapier-blue font-semibold hover:underline flex items-center"
            >
              Discover Our Chatbot Solutions
            </Link>
          </div>
        </div>

        {/* Solutions Section */}
        <div className="mt-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <h3 className="zapier-heading-md mb-4 md:mb-0">
              Featured AI Marketing Solutions
            </h3>
            <Link
              href="/case-studies"
              className="text-black font-semibold hover:underline flex items-center"
            >
              View All Case Studies
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Solution Card 1 */}
            <div className="border border-gray-200 bg-zapier-offwhite rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              <Link href="/solutions/gpt-integration" className="group">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-zapier-dark group-hover:text-zapier-blue transition-colors">
                        GPT Integration for Enhanced Customer Support
                      </h4>
                    </div>
                    <div className="flex items-center">
                      <Image
                        src="https://ext.same-assets.com/2094157027/1324683810.png"
                        alt="GPT Integration"
                        width={24}
                        height={24}
                      />
                    </div>
                  </div>
                  <p className="text-sm text-zapier-dark opacity-80">
                    Implement advanced GPT models to automate customer
                    interactions and provide personalized responses
                  </p>
                </div>
              </Link>
            </div>

            {/* Solution Card 2 */}
            <div className="border border-gray-200 bg-zapier-offwhite rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              <Link href="/solutions/nlp-solutions" className="group">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-zapier-dark group-hover:text-zapier-blue transition-colors">
                        NLP Solutions for Content Optimization
                      </h4>
                    </div>
                    <div className="flex items-center">
                      <Image
                        src="https://ext.same-assets.com/2094157027/1324683810.png"
                        alt="NLP Solutions"
                        width={24}
                        height={24}
                      />
                    </div>
                  </div>
                  <p className="text-sm text-zapier-dark opacity-80">
                    Leverage natural language processing to analyze and optimize
                    your content marketing strategy
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
