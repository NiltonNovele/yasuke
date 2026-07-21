// Yasuke Group — Home Page
// Design: Corporate Dark Luxury | All sections assembled
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import InvestmentsSection from "@/components/InvestmentsSection";
import JobsSection from "@/components/JobsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1a1a14" }}>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <InvestmentsSection />
      {/* <JobsSection /> */}
      <ContactSection />
      <Footer />
    </div>
  );
}
