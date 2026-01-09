import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CustomCursor from './components/CustomCursor';
import MarqueeSection from './components/MarqueeSection';
import FeaturesSection from './components/FeaturesSection';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import DynamicBackground from './components/DynamicBackground';
import ContactFooter from './components/ContactFooter';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-brand-dark min-h-screen w-full relative selection:bg-brand-red selection:text-white cursor-none">
      {/* Sticky Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-brand-red z-[100] origin-left shadow-[0_0_20px_rgba(230,0,0,0.5)]"
        style={{ scaleX }}
      />
      
      <CustomCursor />
      <DynamicBackground />
      <Navbar />
      <Hero />
      <MarqueeSection />
      <FeaturesSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactFooter />
    </div>
  );
};

export default App;