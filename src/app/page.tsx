import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import StatsSection from "@/components/stats/StatsSection";
import About from "@/components/about/About";
import TechMarquee from "@/components/techstack/TechMarquee";
import Services from "@/components/services/Services";
import Projects from "@/components/projects/Projects";
import WorkflowShowcase from "@/components/workflows/WorkflowShowcase";
import WhyChooseMe from "@/components/why/WhyChooseMe";
import CaseStudies from "@/components/casestudies/CaseStudies";
import Pricing from "@/components/pricing/Pricing";
import Testimonials from "@/components/testimonials/Testimonials";
import FAQ from "@/components/faq/FAQ";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <StatsSection />
        <About />
        <TechMarquee />
        <Services />
        <Projects />
        <WorkflowShowcase />
        <WhyChooseMe />
        <CaseStudies />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
