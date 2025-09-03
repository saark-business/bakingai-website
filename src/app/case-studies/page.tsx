import Study from "@/components/Study";
const Studies = [
  {
    title: "Baking AI",
    industry: "AI & Technology",
    mainMetric: {
      value: "35 → 400+",
      label: "Daily Clicks Growth",
      color: "primary" as const,
    },
    additionalMetrics: [
      {
        value: "7 months",
        label: "Campaign Duration",
        color: "accent" as const,
      },
      { value: "1000%+", label: "Traffic Increase", color: "success" as const },
    ],
    background:
      "Before we started, Baking AI had only an offline presence with a strong brand value. However, their website wasn't optimized much with service pages and little content. Initially, we had to start the SEO strategy from zero level.",
    results: [
      "Organic site traffic growth comparing the last 3 months vs the previous 3 months",
      "Started SEO campaign 7 months ago (27 May 2024) with impressive results",
      "Transformed from offline-only to strong online presence",
    ],
    whatWeDid: [
      "Planning the website architecture",
      "Planning course pages",
      "Planning local backlinking campaigns",
      "Redesigning the UI/UX of landing pages and blog articles",
      "Strengthening the Website's Foundation - Created services/other pages",
      "Fixed the on-page optimization and invested in custom schema",
      "Started Backlink Campaign with Homepage authority",
      "Ensured GMB and NAP Citations for Local SEO across three Indian cities",
    ],
  },
  {
    title: "Tempcon",
    industry: "B2B Industrial",
    mainMetric: {
      value: "0Cr → 1Cr+",
      label: "Annual Revenue Growth",
      color: "primary" as const,
    },
    additionalMetrics: [
      { value: "200+", label: "B2B Leads/Month", color: "accent" as const },
      {
        value: "100%",
        label: "Lead Quality Improvement",
        color: "success" as const,
      },
    ],
    background:
      "Tempcom.co.in is an industrial chiller manufacturer and supplier that was working on a hybrid model. High-End Cooling Industries were not able to know about their product and services and content was not optimized.",
    challenges: [
      "Leads were being generated only through LinkedIn and Paid ads",
      "ROI was negative even after working for a few months",
      "Platform issues with their business model",
      "Poor organic presence",
    ],
    results: [
      "Helped them in rebranding their website and pivot to a different model",
      "Scaled organic leads from 0 to 200+ B2B leads a month",
      "Helped them generate yearly revenue of INR 1-2 cr+",
    ],
    whatWeDid: [
      "Multiple meetings with decision-makers to discuss major issues",
      "Developed solid pivot strategy",
      "Complete website rebranding",
      "Business model transformation",
      "Organic lead generation system implementation",
    ],
  },
  {
    title: "Print-on-Demand Platform",
    industry: "E-commerce & Printing",
    mainMetric: {
      value: "200,247",
      label: "CTA Clicks Generated",
      color: "accent" as const,
    },
    additionalMetrics: [
      { value: "14%", label: "Traffic Improvement", color: "success" as const },
      {
        value: "3 months",
        label: "Time to Results",
        color: "primary" as const,
      },
    ],
    background:
      "The website is a B2B brand, a leading print-on-demand platform in India. They have built a strong brand over the years. However, they wanted to scale their traffic and beat their competitors by creating more content and planning topical hubs around print-on-demand, eCommerce, custom printing, and dropshipping.",
    results: [
      "Improved the organic traffic metric by 14% in 3 month comparison",
      "Set up conversion tracking and generated 200,247 CTA clicks in a month",
      "Enhanced competitive positioning in the market",
    ],
    whatWeDid: [
      "Fixing the Keyword cannibalization issue",
      "Updating existing content",
      "Setting content guidelines and training writers",
      "Creating topic clusters and content hubs",
      "Custom schema markup implementation",
      "Setting up conversion tracking systems",
    ],
  },
  {
    title: "US SaaS Company",
    industry: "Property Management Software",
    mainMetric: {
      value: "60%",
      label: "Traffic Increase",
      color: "primary" as const,
    },
    additionalMetrics: [
      { value: "600+", label: "Published Articles", color: "accent" as const },
      { value: "DR 40", label: "Domain Rating", color: "success" as const },
    ],
    background:
      "Recently, we worked with a US-based SaaS company operating in the property management and real estate niche with high competition. The website has published 600+ articles over the last 10 years, most of which are user-focused. The brand value is comparatively high compared to any new competitor in the niche.",
    challenges: [
      "Constantly saw a decline in overall site traffic",
      "Most traffic was coming from branded searches only",
      "High competition in property management niche",
      "Starting traffic was only ~3,000/month",
    ],
    results: [
      "Achieved 60% increase in overall traffic",
      "Reversed the declining traffic trend",
      "Improved performance of existing pages",
      "Enhanced lead generation capabilities",
    ],
    whatWeDid: [
      "Identifying pages that need content updates",
      "Identifying search intent for better targeting",
      "Creating systems, SOPs, and content outlines",
      "Fixing technical issues across the website",
      "Creating and publishing optimized content",
    ],
  },
];

export default function CaseStudies() {
  return (
    <div className="min-h-screen">
      <div className="h-screen fixed top-0 bg-cover bg-[url('/office.jpg')] -z-50 left-0 w-full "></div>
      <div className="bg-gradient-to-b from-gray-900 via-gray-800/80 to-gray-100 fixed top-0 left-0 w-screen h-screen -z-40"></div>
      <div className="z-40 flex h-screen flex-col sticky top-20 ">
        <h1 className="text-4xl  md:text-4xl lg:text-6xl font-bold pt-[30vh] text-center bg-clip-text text-transparent bg-white mb-4">
          Case Studies
        </h1>
        <div className="text-gray-100 mx-4 lg:text-2xl text-center  lg:mx-64">
          Discover how we've helped businesses transform their digital presence,
          scale their revenue, and achieve remarkable growth through strategic
          SEO and marketing.
        </div>
      </div>
      <div className="bg-zapier-offwhite relative mx-4 lg:mx-24 h-full rounded-lg p-6 lg:p-12 my-24 z-40">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-zapier-dark text-white rounded-full text-sm font-medium mb-4">
            SUCCESS STORIES
          </div>
          <h2 className="zapier-heading-lg">
            Success Stories That Speak for Themselves
          </h2>
          <p className="zapier-paragraph max-w-3xl mx-auto mt-4">
            From startups to established enterprises, see how our strategic
            approach delivers measurable results across diverse industries.
          </p>
        </div>
        <div className="grid grid-cols-1  gap-8 max-w-7xl lg:mx-auto">
          {Studies.map((study, index) => (
            <Study key={index} {...study} />
          ))}
        </div>
      </div>
      <section className="bg-white py-20 z-40 relative">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Become Our Next Success Story?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with proven
            SEO and marketing strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="zapier-btn-primary">Start Your Project</button>
          </div>
        </div>
      </section>
    </div>
  );
}
