import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FarmerCards from "@/components/FarmerCards";
import StatsBar from "@/components/StatsBar";
import FeaturedProducts from "@/components/FeaturedProducts";
import HowItWorks from "@/components/HowItWorks";
import ForPatients from "@/components/ForPatients";
import ForPharmacists from "@/components/ForPharmacists";
import Testimonials from "@/components/Testimonials";
import NewsletterCTA from "@/components/NewsletterCTA";
import PharmaFooter from "@/components/PharmaFooter";

const Index = () => (
  <div className="min-h-screen bg-background">
    <ScrollProgress />
    <Navbar />
    <HeroSection />
    <StatsBar />
    <div id="features">
      <FeaturedProducts />
    </div>
    <div id="how-it-works">
      <HowItWorks />
    </div>
    <ForPatients />
    <ForPharmacists />
    <div id="why-rxguardians">
      <FarmerCards />
    </div>
    <Testimonials />
    <NewsletterCTA />
    <PharmaFooter />
  </div>
);

export default Index;
