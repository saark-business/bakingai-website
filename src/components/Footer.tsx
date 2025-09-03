"use client";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaInstagram, FaMedium, FaReddit, FaXTwitter } from "react-icons/fa6";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
const apps = [
  {
    category: "0–9",
    items: [
      { name: "10Web", description: "AI-powered WordPress builder", link: "" },
      {
        name: "3Dvista",
        description: "Virtual tours and interactive 3D content",
        link: "",
      },
      { name: "8thWall", description: "WebAR development platform", link: "" },
    ],
  },
  {
    category: "A",
    items: [
      {
        name: "Adobe Sensei",
        description:
          "AI in Adobe tools for content intelligence and design automation",
        link: "",
      },
      { name: "Ahrefs", description: "SEO and keyword analysis", link: "" },
      {
        name: "Airtable",
        description: "No-code database with AI automations",
        link: "",
      },
      {
        name: "Algolia",
        description: "AI-powered search and discovery API",
        link: "",
      },
      {
        name: "Amplitude",
        description: "Product and behavioral analytics",
        link: "",
      },
      {
        name: "Apollo.io",
        description: "AI-enriched B2B lead generation",
        link: "",
      },
      {
        name: "AutoGPT",
        description: "Autonomous AI agent for tasks",
        link: "",
      },
      {
        name: "Autopilot",
        description: "Visual marketing automation tool",
        link: "",
      },
      {
        name: "AWS (Rekognition, Comprehend, Lex, etc.)",
        description: "AI and backend infrastructure",
        link: "",
      },
    ],
  },
  {
    category: "B",
    items: [
      {
        name: "Botpress",
        description: "Open-source conversational AI platform",
        link: "",
      },
      {
        name: "Bubble",
        description: "No-code web app builder with plugin support",
        link: "",
      },
      {
        name: "Builder.io",
        description: "Visual web development powered by AI",
        link: "",
      },
      {
        name: "Bardeen",
        description: "AI task and workflow automation",
        link: "",
      },
    ],
  },
  {
    category: "C",
    items: [
      {
        name: "ChatGPT / OpenAI API",
        description: "AI-powered content generation and automation",
        link: "",
      },
      {
        name: "Copilot (GitHub)",
        description: "AI assistant for developers",
        link: "",
      },
      {
        name: "Content at Scale",
        description: "AI SEO blog writing",
        link: "",
      },
      {
        name: "ClickFunnels",
        description: "Funnel building with AI copy suggestions",
        link: "",
      },
      {
        name: "Clearbit",
        description: "Enriched customer data for personalization",
        link: "",
      },
      {
        name: "Claude (Anthropic)",
        description: "Conversational AI model",
        link: "",
      },
    ],
  },
  {
    category: "D",
    items: [
      {
        name: "DALL·E",
        description: "AI image generation from prompts",
        link: "",
      },
      { name: "Databox", description: "Business analytics platform", link: "" },
      {
        name: "Dialogflow",
        description: "Google’s AI-powered chatbot builder",
        link: "",
      },
      { name: "DeepL", description: "AI translation", link: "" },
      {
        name: "Durable.co",
        description: "AI website builder for businesses",
        link: "",
      },
    ],
  },
  {
    category: "E",
    items: [
      {
        name: "Elementor AI",
        description: "WordPress site builder with AI content suggestions",
        link: "",
      },
      {
        name: "EngageBay",
        description: "CRM + marketing automation with AI",
        link: "",
      },
      { name: "ElevenLabs", description: "AI voice generation", link: "" },
      {
        name: "Evolv AI",
        description: "Conversion optimization via automated experimentation",
        link: "",
      },
    ],
  },
  {
    category: "F",
    items: [
      {
        name: "Firebase",
        description: "Backend platform for web/mobile with AI integration",
        link: "",
      },
      {
        name: "Figma + FigJam AI",
        description: "Collaborative design tools with AI features",
        link: "",
      },
      {
        name: "Frase.io",
        description: "AI SEO and content optimization",
        link: "",
      },
      {
        name: "FlowiseAI",
        description: "Open-source UI for building LangChain flows",
        link: "",
      },
    ],
  },
  {
    category: "G",
    items: [
      { name: "Grammarly", description: "AI writing assistant", link: "" },
      {
        name: "Google Cloud AI",
        description: "Vision, NLP, ML APIs",
        link: "",
      },
      {
        name: "GPT-4o / GPT-4-turbo",
        description: "Powerful models from OpenAI",
        link: "",
      },
      {
        name: "GrowthBar",
        description: "AI writing and SEO platform",
        link: "",
      },
    ],
  },
  {
    category: "H",
    items: [
      {
        name: "HubSpot",
        description: "CRM and marketing suite with AI-driven tools",
        link: "",
      },
      {
        name: "Hotjar",
        description: "Behavior analytics with AI insights",
        link: "",
      },
      {
        name: "Hugging Face",
        description: "Open-source AI models and transformers",
        link: "",
      },
    ],
  },
  {
    category: "I",
    items: [
      {
        name: "IBM Watson",
        description: "NLP, conversation, and ML services",
        link: "",
      },
      { name: "Inferkit", description: "AI text generation", link: "" },
      {
        name: "Instapage",
        description: "Landing page builder with AI experimentation",
        link: "",
      },
    ],
  },
  {
    category: "J",
    items: [
      {
        name: "Jasper.ai",
        description: "AI content and ad copy generation",
        link: "",
      },
      {
        name: "Jetpack AI",
        description: "AI writing and site tools for WordPress",
        link: "",
      },
      {
        name: "JivoChat",
        description: "AI-powered live chat and CRM integration",
        link: "",
      },
    ],
  },
  {
    category: "K",
    items: [
      {
        name: "Klaviyo",
        description: "AI-driven email marketing and eCommerce automation",
        link: "",
      },
      {
        name: "Kinsta",
        description: "Managed hosting with AI performance monitoring",
        link: "",
      },
      {
        name: "Kore.ai",
        description: "AI-powered virtual assistant platform",
        link: "",
      },
    ],
  },
  {
    category: "L",
    items: [
      {
        name: "Leadfeeder",
        description: "B2B lead identification from website traffic",
        link: "",
      },
      {
        name: "Looker Studio (Google)",
        description: "Data visualization with AI integration",
        link: "",
      },
      {
        name: "LangChain",
        description: "Framework for building AI apps with LLMs",
        link: "",
      },
    ],
  },
  {
    category: "M",
    items: [
      {
        name: "Mailchimp",
        description: "Email marketing with AI insights",
        link: "",
      },
      {
        name: "Midjourney",
        description: "AI image generation via Discord",
        link: "",
      },
      {
        name: "Marketo",
        description: "AI-augmented marketing automation",
        link: "",
      },
      {
        name: "ManyChat",
        description: "AI + rule-based chatbot builder for Messenger/IG",
        link: "",
      },
      {
        name: "Metricool",
        description: "Social media planning with AI analysis",
        link: "",
      },
    ],
  },
  {
    category: "N",
    items: [
      {
        name: "Netlify",
        description: "Web hosting with AI deploy previews",
        link: "",
      },
      {
        name: "Notion AI",
        description: "Docs, project management, and content generation",
        link: "",
      },
      { name: "Narrato", description: "AI content workspace", link: "" },
    ],
  },
  {
    category: "O",
    items: [
      {
        name: "Optimizely",
        description: "A/B testing and personalization with AI",
        link: "",
      },
      {
        name: "Outranking",
        description: "AI SEO and content optimization",
        link: "",
      },
      {
        name: "OpenAI Codex",
        description: "AI code generation engine",
        link: "",
      },
    ],
  },
  {
    category: "P",
    items: [
      {
        name: "Pinecone",
        description: "Vector database for LLM and RAG apps",
        link: "",
      },
      {
        name: "Plausible Analytics",
        description: "Privacy-first, lightweight analytics",
        link: "",
      },
      {
        name: "PostHog",
        description: "Product analytics with AI insights",
        link: "",
      },
      {
        name: "Phrasee",
        description: "AI for email subject lines and marketing copy",
        link: "",
      },
    ],
  },
  {
    category: "Q",
    items: [
      {
        name: "Qlik Sense",
        description: "AI-powered business intelligence",
        link: "",
      },
      {
        name: "Quickchat AI",
        description: "GPT-powered customer support bots",
        link: "",
      },
    ],
  },
  {
    category: "R",
    items: [
      {
        name: "Retool",
        description: "Low-code platform for internal tools with AI support",
        link: "",
      },
      {
        name: "RunwayML",
        description: "AI for video editing and content creation",
        link: "",
      },
      {
        name: "Rasa",
        description: "Open-source conversational AI framework",
        link: "",
      },
    ],
  },
  {
    category: "S",
    items: [
      {
        name: "Surfer SEO",
        description: "AI-powered content strategy and SEO writing",
        link: "",
      },
      {
        name: "Segment",
        description: "Customer data platform with AI-powered routing",
        link: "",
      },
      {
        name: "Shopify Magic",
        description: "AI for product descriptions and marketing",
        link: "",
      },
      {
        name: "SEMrush",
        description: "SEO and marketing toolkit with AI features",
        link: "",
      },
      {
        name: "Stable Diffusion",
        description: "Open-source image generation model",
        link: "",
      },
    ],
  },
  {
    category: "T",
    items: [
      { name: "TensorFlow.js", description: "Run ML in the browser", link: "" },
      {
        name: "Typeform",
        description: "Smart forms and surveys with AI logic",
        link: "",
      },
      {
        name: "Tidio",
        description: "AI chatbot and live chat for websites",
        link: "",
      },
      {
        name: "Tabnine",
        description: "AI code completion assistant",
        link: "",
      },
    ],
  },
  {
    category: "U",
    items: [
      {
        name: "Uberflip",
        description: "AI content experience platform",
        link: "",
      },
      {
        name: "Unbounce",
        description: "Smart traffic landing pages with AI optimization",
        link: "",
      },
      {
        name: "Uizard",
        description: "AI UI design from hand-drawn wireframes",
        link: "",
      },
    ],
  },
  {
    category: "V",
    items: [
      {
        name: "VWO",
        description: "A/B testing and conversion rate optimization",
        link: "",
      },
      {
        name: "Voiceflow",
        description: "Conversational AI builder for voice/chat apps",
        link: "",
      },
      {
        name: "Vercel AI SDK",
        description: "For building AI apps on Next.js stack",
        link: "",
      },
    ],
  },
  {
    category: "W",
    items: [
      {
        name: "Webflow",
        description: "Visual web development with AI enhancements",
        link: "",
      },
      {
        name: "Wit.ai",
        description: "NLP and voice AI tools from Meta",
        link: "",
      },
      {
        name: "Writer.com",
        description: "Enterprise-grade AI writing assistant",
        link: "",
      },
    ],
  },
  {
    category: "X",
    items: [
      {
        name: "Xano",
        description: "Backend-as-a-service with automation and logic",
        link: "",
      },
      {
        name: "Xembly",
        description: "AI executive assistant for meetings and follow-ups",
        link: "",
      },
    ],
  },
  {
    category: "Y",
    items: [
      {
        name: "Yoast SEO",
        description: "SEO plugin with smart suggestions",
        link: "",
      },
      {
        name: "Yext",
        description: "AI search and knowledge base for websites",
        link: "",
      },
    ],
  },
  {
    category: "Z",
    items: [
      {
        name: "Zapier",
        description: "Automation workflows with AI actions",
        link: "",
      },
      {
        name: "Zoho CRM / Zoho Zia",
        description: "AI-powered business automation",
        link: "",
      },
    ],
  },
];

const footerLinks = [
  {
    title: "SERVICES",
    links: [
      { title: "AI Content Creation", href: "/solutions/ai-content-creation" },
      { title: "AI Marketing", href: "/solutions/ai-marketing-services" },
      { title: "Generative AI Strategy", href: "/solutions/generative-ai" },
      { title: "Answer Engine Optimization", href: "/solutions/sxo" },
      { title: "Product Development", href: "/solutions/product-development" },
      {
        title: "Product Optimization",
        href: "/solutions/product-optimisations",
      },
    ],
  },
  {
    title: "FULL STACK",
    links: [
      { title: "ReactJS", href: "" },
      { title: "NodeJS", href: "" },
      { title: "VueJS", href: "" },
      { title: "Java", href: "" },
      { title: "PHP", href: "" },
      { title: "Python", href: "" },
      { title: "Django", href: "" },
      { title: "Ruby on Rails", href: "" },
      { title: "MEAN Stack", href: "" },
      { title: "MERN Stack", href: "" },
      { title: ".NET", href: "" },
    ],
  },
  {
    title: "INDUSTRIES",
    links: [
      { title: "E-commerce", href: "" },
      { title: "Finance", href: "" },
      { title: "Healthcare", href: "" },
      { title: "Technology", href: "" },
      { title: "Education", href: "" },
    ],
  },
  {
    title: "MOBILE APP",
    links: [
      { title: "IOS App", href: "" },
      { title: "Android App", href: "" },
      { title: "React Native App", href: "" },
      { title: "Flutter App", href: "" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { title: "Blog", href: "https://bakingai.com/blog" },
      { title: "Case Studies", href: "/case-studies" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { title: "About Us", href: "/about" },
      { title: "Contact", href: "/contact" },
      { title: "Partner Program", href: "/partners" },
    ],
  },
];

export function Footer() {
  const [openIndexes, setOpenIndexes] = useState<number | null>();

  // const toggle = (i: number) => {
  //   setOpenIndexes((prev) => {
  //     if (prev === i) {
  //       setOpenIndexes(null);
  //     } else {
  //       setOpenIndexes(i);
  //     }
  //   });
  // };
  const toggle = (i: number) => {
    setOpenIndexes((prev) => (prev === i ? null : i));
  };
  return (
    <footer className="bg-zapier-offwhite text-black relative">
      <div className="flex-col justify-center items-center p-4 hidden lg:flex">
        <h4 className="font-bold text-gray-500 p-4">apps by title</h4>
        <div className="flex flex-wrap gap-4 text-sm justify-center text-gray-500">
          {apps.map((app, i) => {
            return (
              <div key={app.category}>
                <div
                  className="hover:cursor-pointer hover:underline"
                  onClick={() => toggle(i)}
                >
                  {app.category}
                </div>
                <div className={`gap-4 absolute w-full m-4 flex flex-wrap `}>
                  {app.items.map((item) => (
                    <div
                      key={item.name}
                      className={`${i === openIndexes ? "block" : "hidden"} hover:cursor-pointer hover:underline`}
                    >
                      <Tooltip>
                        <TooltipTrigger>{item.name}</TooltipTrigger>
                        <TooltipContent>
                          <p>{item.description}</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="zapier-container py-16">
        {/* Main Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 mb-16">
          {/* Logo and social */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <img
                src="/bakingAITransparent.png"
                alt="baking AI logo"
                className="inline h-12 -mt-6"
              />
            </Link>
            <p className=" text-sm opacity-80 mb-6 pr-12">
              India's leading AI marketing agency helping businesses leverage
              artificial intelligence for growth.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://twitter.com/BakingAi"
                className=" hover:text-zapier-blue"
                aria-label="X"
              >
                <FaXTwitter />
              </a>
              <a
                href="https://www.linkedin.com/company/baking-ai/"
                className=" hover:text-zapier-blue"
                aria-label="LinkedIn"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/bakingai"
                className=" hover:text-zapier-blue"
                aria-label="Facebook"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/bakingai/?igshid=YmMyMTA2M2Y%3D"
                className=" hover:text-zapier-blue"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://medium.com/@bakingai"
                className=" hover:text-zapier-blue"
                aria-label="Instagram"
              >
                <FaMedium size={20} />
              </a>
              <a
                href="https://www.reddit.com/r/BakingAI/"
                className=" hover:text-zapier-blue"
                aria-label="Instagram"
              >
                <FaReddit size={20} />
              </a>
            </div>
            <div className="my-4">
              <button
                className="border border-black hover:border-zapier-blue text-black hover:text-zapier-blue hover:cursor-pointer mt-4 flex w-fit rounded-full px-8 py-2.5 text-sm font-semibold shadow-md transition-transform transform hover:scale-105"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Scroll to top
                <ArrowUp className="h-4 w-4 mx-2" />
              </button>
            </div>
          </div>

          {/* Footer link columns */}
          {footerLinks.map((category, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4">{category.title}</h3>
              <ul className="space-y-3">
                {category.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.href?.length ? (
                      <Link
                        href={link.href}
                        className="text-sm opacity-80 hover:opacity-100 hover:text-zapier-blue transition-colors"
                        target="_blank"
                      >
                        {link.title}
                      </Link>
                    ) : (
                      <span className="text-sm opacity-80">{link.title}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-sm  opacity-60">
                © {new Date().getFullYear()} BakingAI. All rights reserved.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link
                href="/terms-conditions"
                className=" opacity-60 hover:opacity-100"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/privacy-policy"
                className=" opacity-60 hover:opacity-100"
              >
                Privacy Policy
              </Link>
              <Link href="/glossary" className="opacity-60 hover:opacity-100">
                Glossary
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
