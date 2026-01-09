import React from 'react';
import { Dumbbell, Facebook, Linkedin, Instagram, Twitter, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactFooter: React.FC = () => {
  return (
    <footer className="w-full bg-black pt-20 relative overflow-hidden">
      
      {/* --- CTA Section --- */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-6 mb-24">
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full bg-brand-red rounded-[2.5rem] md:rounded-[4rem] overflow-hidden px-6 py-20 md:py-24 text-center group"
        >
            {/* Background Pattern (Checkerboard subtle effect) */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" 
                 style={{ 
                    backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)',
                    backgroundPosition: '0 0, 20px 20px',
                    backgroundSize: '40px 40px'
                 }} 
            />
            
            {/* Floating Glows */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-black uppercase tracking-tight mb-6">
                    Connect Engage Transform
                </h2>
                <p className="text-black/80 font-medium text-sm md:text-lg max-w-2xl mb-10 tracking-wide uppercase">
                    Join A Vibrant Community For Fuel Motivation, Engagement Drives Progress, And Transformation
                </p>

                {/* Input Field */}
                <div className="flex flex-col md:flex-row items-center gap-4 w-full max-w-lg">
                    <div className="relative w-full">
                        <input 
                            type="email" 
                            placeholder="Your Email" 
                            className="w-full bg-white text-black px-6 py-4 rounded-full outline-none focus:ring-4 focus:ring-black/20 transition-all font-medium placeholder:text-gray-400"
                        />
                    </div>
                    <button className="w-full md:w-auto bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-gray-900 hover:scale-105 transition-all duration-300 whitespace-nowrap">
                        Join Now
                    </button>
                </div>
            </div>
        </motion.div>
      </div>

      {/* --- Footer Content --- */}
      <div className="max-w-[1400px] mx-auto px-6 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start border-t border-white/10 pt-16">
            
            {/* Column 1: Brand */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-center gap-2 mb-6 group cursor-pointer">
                    <div className="relative">
                        <Dumbbell className="text-brand-red w-8 h-8 -rotate-45" strokeWidth={3} />
                        <div className="absolute inset-0 bg-brand-red blur-lg opacity-40"></div>
                    </div>
                    <span className="text-2xl font-display font-bold tracking-wide italic text-white">
                    X1<span className="text-brand-red">FITNESS</span>
                    </span>
                </div>
                <p className="text-gray-400 text-sm max-w-xs leading-relaxed font-medium">
                    Your Go-To For Personalized Workouts, Meal Plans, And Expert Fitness Advice.
                </p>
            </div>

            {/* Column 2: Socials & Links */}
            <div className="flex flex-col items-center justify-center">
                <h4 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-6">Follow Us On</h4>
                
                {/* Social Icons */}
                <div className="flex gap-6 mb-8">
                    {[Facebook, Linkedin, Instagram, Twitter].map((Icon, i) => (
                        <a key={i} href="#" className="bg-white text-black p-3 rounded-lg hover:bg-brand-red hover:text-white transition-all duration-300 hover:-translate-y-1">
                            <Icon className="w-6 h-6" />
                        </a>
                    ))}
                </div>

                {/* Nav Links */}
                <ul className="flex flex-wrap justify-center gap-6 md:gap-8">
                    {['Home', 'About', 'Features', 'Service', 'Exercise'].map((link) => (
                        <li key={link}>
                            <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-brand-red text-sm font-bold uppercase tracking-wider transition-colors">
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div className="flex flex-col items-center md:items-end text-center md:text-right">
                <h4 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-6">Contact</h4>
                
                <div className="space-y-4 text-sm font-medium">
                    <div className="flex flex-col md:items-end">
                        <span className="text-gray-500 mb-1 uppercase text-xs tracking-wider">Monday-Sunday</span>
                        <span className="text-white">8:00 AM - 5:00 PM</span>
                    </div>
                    
                    <div className="flex flex-col md:items-end">
                        <span className="text-gray-500 mb-1 uppercase text-xs tracking-wider">E-mail</span>
                        <a href="mailto:x1fitness@gmail.com" className="text-white hover:text-brand-red transition-colors">
                            x1fitness@gmail.com
                        </a>
                    </div>
                </div>
            </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-20 pt-8 border-t border-white/5">
            <p className="text-gray-600 text-xs uppercase tracking-widest">
                © 2024 X1FITNESS. All rights reserved. Built for Greatness.
            </p>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;