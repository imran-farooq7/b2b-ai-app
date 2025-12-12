import CTASection from "@/components/cta";
import FeaturesSection from "@/components/feature";
import Footer from "@/components/footer";
import HowItWorks from "@/components/how-it-works";
import Navbar from "@/components/navbar";
import Testimonials from "@/components/testimonials";
import HeroSection from "@/components/ui/hero";

const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Home;
