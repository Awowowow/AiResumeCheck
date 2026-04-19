import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import LandingPageMain from "./LandingPageMain";
import FeaturesSection from "./FeaturesSection";
import HowItWorksSection from "./homePage/HowItWorksSection";
import TestimonialsSection from "./TestimonialsSection";
import CTASection from "./CTASection";
import Footer from "./Footer";
import LandingPageStyles from "./LandingPageStyles";

const LandingPage = ({ onNavigateToLogin }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar scrolled={scrolled} />
      <LandingPageMain />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTASection onNavigateToLogin={onNavigateToLogin} />
      <Footer />
      <LandingPageStyles />
    </div>
  );
};

export default LandingPage;