import { ArrowRight, Users, Target, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen ">
      {/* Hero Section */}
      <div className="pt-16 pb-12 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="zapier-heading-xl  font-bold   mb-6">
            About Baking AI
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
            Baking AI is an AI-powered marketing agency dedicated to helping
            businesses leverage cutting-edge technology to drive growth and
            success. Our mission is to empower our clients with innovative,
            data-driven marketing solutions that deliver measurable results.
          </p>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="py-16 px-8 ">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/80 p-12 bg-zapier-offwhite backdrop-blur-sm shadow-xl border-0">
            <div className="text-center pb-8">
              <div className="text-3xl font-bold text-gray-900 mb-4">
                Our Story
              </div>
            </div>
            <div className="lg:px-8 pb-8">
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                <p className="mb-6 zapier-paragraph">
                  Baking AI was founded in 2023 by a team of marketing experts
                  and AI engineers who recognized the transformative potential
                  of artificial intelligence in the world of marketing.
                  Frustrated by the inefficiencies and limitations of
                  traditional marketing approaches, we set out to build an
                  agency that could harness the power of AI to revolutionize the
                  way businesses connect with their target audiences.
                </p>
                <p className="mb-8 zapier-paragraph">
                  Through extensive research and development, we have developed
                  a suite of proprietary AI tools and algorithms that allow us
                  to analyze vast amounts of data, identify key insights, and
                  craft highly personalized, high-performing marketing
                  campaigns. Our approach is rooted in a deep understanding of
                  the unique challenges and needs of the Marketing landscape,
                  and we are committed to staying at the forefront of the latest
                  marketing technologies and trends.
                </p>
              </div>

              {/* CTA Button */}
              <div className="flex justify-center">
                <button className="w-fit zapier-btn-primary hover:from-blue-700 hover:to-purple-700 text-white hover:shadow-xl transition-all duration-300 group">
                  Request a Demo
                  <ArrowRight className="inline ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values/Mission Cards */}
      <div className="py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/70 p-12 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-xl font-semibold text-gray-900">
                  Data-Driven
                </div>
              </div>
              <div>
                <div className="text-center text-gray-600">
                  We leverage advanced AI algorithms to analyze data and deliver
                  insights that drive measurable results for your business.
                </div>
              </div>
            </div>

            <div className="bg-white/70 p-12 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-purple-600" />
                </div>
                <div className="text-xl font-semibold text-gray-900">
                  Innovation
                </div>
              </div>
              <div>
                <div className="text-center text-gray-600">
                  We stay at the forefront of marketing technology, continuously
                  developing cutting-edge AI solutions.
                </div>
              </div>
            </div>

            <div className="bg-white/70 p-12 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-pink-600" />
                </div>
                <div className="text-xl font-semibold text-gray-900">
                  Client-Focused
                </div>
              </div>
              <div>
                <div className="text-center text-gray-600">
                  We understand the unique challenges of each business and craft
                  personalized marketing strategies.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
