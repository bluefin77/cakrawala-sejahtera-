import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VisionMission from "@/components/VisionMission";
import CoreValues from "@/components/CoreValues";
import Services from "@/components/Services";
import BusinessSectors from "@/components/BusinessSectors";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <VisionMission />
      <CoreValues />
      <Services />
      <BusinessSectors />
      <Footer />
    </div>
  );
};

export default Index;
