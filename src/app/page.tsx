import { HeroSection } from "@/components/HeroSection";
import { AIToolkitSection } from "@/components/AIToolkitSection";
import { CustomerStoriesSection } from "@/components/CustomerStoriesSection";
import { AIResultsSection } from "@/components/AIResultsSection";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Process } from "@/components/Process";
import { FAQ } from "@/components/FAQ";
import { FooterCTA } from "@/components/FooterCTA";
import VideoShowcase from "@/components/showcawseVideo";
export default function Home() {
  return (
    <main id="main" className="">
      <HeroSection />
      <Services />
      <Projects />
      <VideoShowcase/>
      <AIToolkitSection />
      <CustomerStoriesSection />
      <Testimonials />
      <Process />
      <AIResultsSection />
      <FAQ />
      <FooterCTA />
    </main>
  );
}
