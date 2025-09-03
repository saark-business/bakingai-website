import Link from "next/link.js";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Lightbulb,
  Users,
  Cog,
  TrendingUp,
  Target,
  BarChart3,
  Shield,
  Search,
  Zap,
  Brain,
  Eye,
  CheckCircle,
  Settings,
  Globe,
  Award,
  Clock,
  AlertTriangle,
  Trophy,
} from "lucide-react";
export default function UseCasas() {
  interface BenefitItem {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
  }
  const benefits: BenefitItem[] = [
    {
      icon: Cog,
      title: "Business Processes Automation",
    },
    {
      icon: Shield,
      title: "Human Error Reduction",
    },
    {
      icon: Globe,
      title: "Digital Transformation",
    },
    {
      icon: Users,
      title: "Customer Churn Retention",
    },
    {
      icon: Target,
      title: "Business Personalization",
    },
    {
      icon: TrendingUp,
      title: "Demand Forecasting",
    },
    {
      icon: BarChart3,
      title: "Brand Health Monitoring",
    },
    {
      icon: Search,
      title: "Personalised Customer Experience",
    },
    {
      icon: Brain,
      title: "Data-Driven Business Strategy",
    },
    {
      icon: CheckCircle,
      title: "Increased Sales",
    },
    {
      icon: Eye,
      title: "Analytics & Insights",
    },
    {
      icon: Award,
      title: "Cost Reduction",
    },
    {
      icon: Zap,
      title: "Improved Efficiency",
    },
    {
      icon: Lightbulb,
      title: "Better Decision Making",
    },
    {
      icon: Settings,
      title: "Improved Customer Service",
    },
    {
      icon: Clock,
      title: "Predictive Maintenance",
    },
    {
      icon: AlertTriangle,
      title: "Anomaly Detection",
    },
    {
      icon: Trophy,
      title: "Competitive Advantage",
    },
  ];
  const tableData = [
    {
      industry: "Marketing & Sales",
      computerVision: [
        "User experience with visual search",
        "Plagiarism detection with image similarity search",
      ],
      predictiveAnalytics: [
        "Personalized content recommendation",
        "Historical data analysis on customers' activity",
        "Predictive sales analytics",
      ],
      nlp: [
        "Sentiment analysis",
        "Customer segmentation, customized content creation for your marketing campaign",
        '"Voice of the customer" personalized assistant or chatbots',
      ],
      dataCaptureOcr: ["Invoice, receipts processing"],
    },
    {
      industry: "HealthCare",
      computerVision: [
        "Imaging & disease prediction / identification",
        "Action recognition and fall detection for patient care",
        "Physical therapy and fitness with pose estimation",
        "Personnel authentication with face recognition",
      ],
      predictiveAnalytics: [
        "Medicaments demand forecasting for stockout prevention",
        "Inventory optimization",
        "Hospital personnel load prediction based on patient historical visits",
        "EHR patient data analytics",
        "Claims management",
        "Prior authorization",
      ],
      nlp: [
        "Data extraction for intelligent diagnostics",
        "Outcome prediction based on admission notes",
        "Analysis of unstructured data in doctor notes",
        "Prescriptions data analytics, Medicine predictions based on symptoms and illness",
      ],
      dataCaptureOcr: ["Healthcare document digitisation"],
    },
    {
      industry: "Sport & Wellness",
      computerVision: [
        "Injury-free workouts with personalized real-time feedback to optimize physical activity",
        "Object tracking for players to analyse and train movements",
        "Automated ball tracking",
      ],
      predictiveAnalytics: ["Sports performance analysis"],
      nlp: [
        "Collection and analysis of sports fan feedback in social media, AI forecasting",
      ],
      dataCaptureOcr: ["Automated documents processing"],
    },
    {
      industry: "E-commerce",
      computerVision: [
        "Visual search of products for seamless shopping experience",
        "Image similarity search for higher conversion rate",
      ],
      predictiveAnalytics: [
        "Customer behavior analysis and demand prediction",
        "Competitor products analytics",
        "Customer churn prediction",
        "Price analysis",
      ],
      nlp: [
        "Customer sentiment analysis, Products segmentation based on nutri-levels, Connecting your ecommerce online store to alexa portal or any other virtual assistant",
      ],
      dataCaptureOcr: [
        "Contract management",
        "Classification/insights from invoices at scale",
      ],
    },
    {
      industry: "Retail",
      computerVision: [
        "Theft and shoplifting prevention",
        "Personalized services to VIPs (everyone not just vips)",
        "Employee productivity monitoring",
        "Product detection on retail store shelves; shelf stock-out",
      ],
      predictiveAnalytics: ["Historical sales data and trends analysis"],
      nlp: [
        "Customer reviews collection and analyze",
        "Quality issues detection with product semantic analytics",
      ],
      dataCaptureOcr: [
        "Automated data retrieval from invoices, Receipts and other documents",
      ],
    },
    {
      industry: "Agriculture",
      computerVision: [],
      predictiveAnalytics: [
        "Crop yield prediction",
        "Monitoring livestock's health and management",
      ],
      nlp: [
        "Crop growth and health by analyzing data from sensors, Satellite images, and weather forecasts",
      ],
      dataCaptureOcr: ["Automated documents processing"],
    },
    {
      industry: "Game & Entertainment",
      computerVision: [
        "Eye tracking to improve gaming experience",
        "Emotion recognition for personalization",
        "Players movements analysis for sports or dance video games",
      ],
      predictiveAnalytics: ["Player churn prediction"],
      nlp: [
        "Automated analysis of player reviews collected from forums and social media channels",
      ],
      dataCaptureOcr: [],
    },
    {
      industry: "Logistics",
      computerVision: [
        "Cargo damage detection with visual inspection Warehouse analysis",
      ],
      predictiveAnalytics: [
        "Supply planning",
        "Demand forecasting",
        "Route optimization",
        "Freight rates prediction",
        "Predictive maintenance",
        "Sales and marketing analysis",
      ],
      nlp: ["Foreign language data cleansing and building data robustness"],
      dataCaptureOcr: [
        "Back-office tasks automatization",
        "Automated documents processing",
      ],
    },
    {
      industry: "Manufacturing",
      computerVision: [
        "Visual defect detection",
        "Forklift collision prevention",
        "Analog gauge data reading",
      ],
      predictiveAnalytics: [
        "Predictive maintenance",
        "Fraud detection in warranty claims",
      ],
      nlp: ["SOP documents search automation", "Warranty sentiment analytics"],
      dataCaptureOcr: ["Automated documents processing"],
    },
    {
      industry: "FinTech",
      computerVision: [
        "Unauthorized access detection and crime prevention with face recognition",
        "Security management",
      ],
      predictiveAnalytics: [
        "Anomalous transactions detection for fraud prevention",
        "Credit scoring for risk management",
        "Customer data analytics for clients retention",
      ],
      nlp: [
        "Data entry automation, Data analysis and evaluation, Market economy prediction",
      ],
      dataCaptureOcr: [
        "Invoice data capture and automated documents processing",
      ],
    },
    {
      industry: "Insurance",
      computerVision: ["Insurance property cost evaluation"],
      predictiveAnalytics: [
        "Fraud claims detection",
        "Insurance claims value prediction",
        "High loss claims prediction",
      ],
      nlp: ["Claims Fraud Detection Model, Automated claim processing"],
      dataCaptureOcr: ["Automated documents processing"],
    },
  ];
  return (
    <div className="">
      <div className="bg-[url('/glossary.png')] w-zreen text-center h-[50vh] bg-cover bg-no-repeat flex flex-col justify-center">
        <div className="bg-gray-700/50 h-[50vh] absolute w-full left-0 top-20 z-10"></div>
        <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white z-20 lg:leading-[1em]">
          Business Intelligence with AI
        </h1>
        <p className="text-white max-w-7-xl text-xl m-4 z-20">
          Discover a range of AI business applications we’ve created and get
          ideas for your own.
        </p>
      </div>
      <div className="flex flex-col justify-center items-center lg:py-24 py-12 lg:px-44 lg:mt-24">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black z-20 lg:leading-[1em]">
          Ways Your Business Can Benefit
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 m-12 lg:m-16">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className={`group p-6 transition-all duration-300 hover:bg-benefit-card-hover hover:-translate-y-1 ${index%2===0?"bg-zapier-offwhite":""}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-benefit-icon-bg rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-benefit-icon" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      {benefit.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col justify-center items-center lg:py-24 py-12 lg:px-44">
        <h1 className="text-2xl md:text-3xl text-center lg:text-4xl font-bold text-black z-20 lg:leading-[1em]">
          Smart Problem Solving with AI
        </h1>
        <div className="m-16 overflow-x-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-700 hover:bg-slate-700">
                <TableHead className="text-white font-semibold border-r border-slate-600 w-48">
                  Industry
                </TableHead>
                <TableHead className="text-white font-semibold border-r border-slate-600">
                  Computer Vision
                </TableHead>
                <TableHead className="text-white font-semibold border-r border-slate-600">
                  Predictive Analytics
                </TableHead>
                <TableHead className="text-white font-semibold border-r border-slate-600">
                  NLP
                </TableHead>
                <TableHead className="text-white font-semibold">
                  Data Capture/OCR
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.map((row, index) => (
                <TableRow key={index} className="border-b border-slate-200">
                  <TableCell className="font-semibold text-foreground border-r border-slate-200 bg-slate-50 align-top">
                    {row.industry}
                  </TableCell>
                  <TableCell className="border-r border-slate-200 align-top">
                    <ul className="p-2 space-y-2 w-72 text-wrap">
                      {row.computerVision.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="text-sm text-muted-foreground"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </TableCell>
                  <TableCell className="border-r border-slate-200 align-top">
                    <ul className="p-2 space-y-2 w-72 text-wrap">
                      {row.predictiveAnalytics.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="text-sm text-muted-foreground"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </TableCell>
                  <TableCell className="border-r border-slate-200 align-top">
                    <ul className="p-2 space-y-2 w-72 text-wrap">
                      {row.nlp.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="text-sm text-muted-foreground"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </TableCell>
                  <TableCell className="align-top">
                    <ul className="p-2 space-y-2 w-64 text-wrap">
                      {row.dataCaptureOcr.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="text-sm text-muted-foreground"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-24 flex justify-center items-center">
            <Link href="/contact-sales" className="zapier-btn-primary">
              Seek case consultation now!
            </Link>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center lg:py-24 lg:px-44">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black z-20 lg:leading-[1em]">
          How we Solve problem
        </h1>
        <p className="text-neutral-700 text-center px-8 lg:px-16 max-w-7-xl text-xl m-4 z-20">
          Discover how we solve business challenges using AI! We begin by
          analysing the problem, preparing a proof of concept, advancing it, and
          implementing the solution. Our process ensures that we deliver the
          best possible outcome for our clients. Let us help you unlock the full
          potential of your business with our AI-powered problem-solving
          solutions!
        </p>
        <img src="/use-cases.png" alt="use-cases" className="lg:p-12 py-6" />
      </div>
      <div className="flex flex-col justify-center items-center lg:py-24 py-12 lg:px-44">
        <h1 className="text-2xl text-center md:text-3xl lg:text-4xl font-bold text-black z-20 lg:leading-[1em]">
          Make your users love your business even more with Baking AI
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6  p-12">
            <div className=" bg-zapier-offwhite hover:-rotate-6 hover:z-20  hover:bg-zapier-blue transition-all duration-300 hover:shadow-lg lg:h-full p-10 rounded-lg relative overflow-hidden group">
              <div className="relative z-10 group-hover:text-white">
                <div className="pb-4  w-full">
                  <div className="flex items-center gap-3 mb-3 text-center justify-center">
                    <div className="text-xl group-hover:text-white font-semibold text-gray-900">
                      Users Deserve Better
                    </div>
                  </div>
                </div>
                <div className="group-hover:text-white text-center px-2 text-sm text-neutral-600 font-thin flex justify-center h-full items-center">
                  <div>
                    Empowering Users: Advocating for a More User-Centric Digital
                    Experience
                  </div>
                </div>
              </div>
            </div>
            <div className=" bg-zapier-offwhite hover:-rotate-6 hover:z-20  hover:bg-zapier-blue transition-all duration-300 hover:shadow-lg lg:h-full p-10 rounded-lg relative overflow-hidden group">
              <div className="relative z-10 group-hover:text-white">
                <div className="pb-4  w-full">
                  <div className="flex items-center gap-3 mb-3 text-center justify-center">
                    <div className="text-xl group-hover:text-white font-semibold text-gray-900">
                      Every Insight Matter
                    </div>
                  </div>
                </div>
                <div className="group-hover:text-white text-center px-2 text-sm text-neutral-600 font-thin flex justify-center h-full items-center">
                  <div>
                    We highly value our clients' feedback and prioritize
                    incorporating it into continuous product improvement,
                    aligning our offerings with your specific requirements.
                  </div>
                </div>
              </div>
            </div>
            <div className=" bg-zapier-offwhite hover:-rotate-6 hover:z-20  hover:bg-zapier-blue transition-all duration-300 hover:shadow-lg lg:h-full p-10 rounded-lg relative overflow-hidden group">
              <div className="relative z-10 group-hover:text-white">
                <div className="pb-4  w-full">
                  <div className="flex items-center gap-3 mb-3 text-center justify-center">
                    <div className="text-xl group-hover:text-white font-semibold text-gray-900">
                      Transparency is the key
                    </div>
                  </div>
                </div>
                <div className="group-hover:text-white text-center px-2 text-sm text-neutral-600 font-thin flex justify-center h-full items-center">
                  <div>What you perceive is what you receive.</div>
                </div>
              </div>
            </div>
          </div>
        </h1>
      </div>
    </div>
  );
}
