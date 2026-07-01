import MainLayout from "../layouts/MainLayout";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturesSection from "../components/FeaturesSection";
import StatsSection from "../components/StatsSection";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <MainLayout>
      <Navbar />
      <Hero />
      <FeaturesSection />
      <StatsSection />
      <Footer />
    </MainLayout>
  );
}

export default LandingPage;