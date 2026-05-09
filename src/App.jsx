import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/sections/HeroSection";
import FeaturesSection from "./components/sections/FeaturesSection";
import DishesSection from "./components/sections/DishesSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import CTASeciton from "./components/sections/CTASection";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <DishesSection />
      <TestimonialsSection />
      <CTASeciton />
      <Footer />
    </>
  );
}

export default App;
