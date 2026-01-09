import React, { useState, useEffect } from 'react';
import { Dumbbell, Menu, X, ArrowRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navLinks = ['Home', 'About', 'Services', 'Contact'];

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 transition-all duration-500 border-b ${
          isScrolled 
            ? 'py-4 bg-black/60 backdrop-blur-xl border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
            : 'py-8 bg-transparent border-transparent'
        }`}
      >
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer relative z-50">
            <div className="relative">
                <Dumbbell 
                  className={`text-brand-red w-8 h-8 transition-transform duration-500 ${isScrolled ? 'rotate-0' : 'rotate-[-45deg] group-hover:rotate-0'}`} 
                  strokeWidth={3} 
                />
                <div className="absolute inset-0 bg-brand-red blur-lg opacity-40 group-hover:opacity-70 transition-opacity duration-300"></div>
            </div>
            <span className="text-2xl font-display font-bold tracking-wide italic text-white">
              X1<span className="text-brand-red">FITNESS</span>
            </span>
          </div>

          {/* Desktop Links - Centered */}
          <ul className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <li key={link}>
                <a 
                  href={`#${link.toLowerCase()}`} 
                  className="relative text-xs uppercase tracking-[0.25em] text-gray-300 hover:text-white transition-colors duration-300 font-bold group py-2"
                >
                  {link}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-red transition-all duration-300 group-hover:w-full box-shadow-[0_0_10px_brand-red]"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Right Side: CTA Button (Desktop) & Mobile Toggle */}
          <div className="flex items-center gap-6 relative z-50">
              <button className="hidden lg:block bg-white text-black px-6 py-2 rounded-sm font-display font-bold uppercase tracking-wider hover:bg-brand-red hover:text-white transition-all duration-300 skew-x-[-10deg] hover:skew-x-0">
                  <span className="skew-x-[10deg] inline-block hover:skew-x-0 transition-transform">Join Now</span>
              </button>

              {/* Mobile Menu Toggle */}
              <div className="lg:hidden">
                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-white hover:text-brand-red transition-colors p-2"
                >
                  {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                </button>
              </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-black flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Background texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-brand-red/10 rounded-full blur-[100px] pointer-events-none"></div>

        <ul className="flex flex-col items-center gap-8 relative z-10">
          {navLinks.map((link, index) => (
            <li 
              key={link} 
              className={`transition-all duration-500 delay-[${index * 100}ms] ${
                isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <a 
                href={`#${link.toLowerCase()}`} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-5xl font-display font-bold uppercase italic text-transparent stroke-white hover:text-brand-red hover:stroke-transparent transition-all duration-300 flex items-center gap-4 group"
                style={{ WebkitTextStroke: '1px white' }}
              >
                {link}
                <ArrowRight className="w-8 h-8 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>
        
        <div className={`mt-16 transition-all duration-700 delay-500 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <button className="bg-brand-red text-white px-12 py-5 rounded-sm font-display font-bold text-2xl uppercase tracking-wider skew-x-[-10deg] shadow-[0_0_30px_rgba(230,0,0,0.4)]">
                Start Free Trial
            </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;