import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Users, Laptop, Trophy, ArrowUpRight } from 'lucide-react';

const services = [
  {
    id: 1,
    title: "1-on-1 Training",
    description: "Personalized coaching to shatter your limits. We build the roadmap; you put in the work.",
    price: "From $80/session",
    icon: Dumbbell,
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Group Warfare",
    description: "High-intensity group classes. Compete, sweat, and dominate together.",
    price: "From $150/month",
    icon: Users,
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Online Coaching",
    description: "World-class programming delivered to your phone. Train anywhere, anytime.",
    price: "From $200/month",
    icon: Laptop,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Competition Prep",
    description: "Elite physique sculpting for bodybuilders and athletes ready for the stage.",
    price: "Custom Plan",
    icon: Trophy,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
  }
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative w-full py-24 bg-black overflow-hidden border-t border-white/5">
      
      {/* --- Background Color Grading (New) --- */}
      <div className="absolute inset-0 pointer-events-none z-0">
          {/* Top Right Red Light */}
          <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[radial-gradient(circle,rgba(230,0,0,0.15)_0%,rgba(0,0,0,0)_60%)] mix-blend-screen" />
          
          {/* Bottom Left Red Light */}
          <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-[radial-gradient(circle,rgba(200,0,0,0.15)_0%,rgba(0,0,0,0)_60%)] mix-blend-screen" />

          {/* Center Glow */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full opacity-20">
             <div className="w-full h-full bg-[radial-gradient(circle,rgba(230,0,0,0.1)_0%,rgba(0,0,0,0)_70%)] mix-blend-screen"></div>
          </div>
      </div>

      {/* --- Dynamic Background Marquee --- */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full z-0 overflow-hidden pointer-events-none select-none">
         <div className="flex whitespace-nowrap animate-marquee-left will-change-transform">
             {/* Increased opacity from 0.08 to 0.2 for clear visibility */}
             <span className="text-[15vw] font-display font-black italic text-transparent px-10" style={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.2)' }}>
                TRAIN • ADAPT • EVOLVE • OVERCOME • 
             </span>
             <span className="text-[15vw] font-display font-black italic text-transparent px-10" style={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.2)' }}>
                TRAIN • ADAPT • EVOLVE • OVERCOME • 
             </span>
         </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-brand-red font-bold tracking-[0.2em] uppercase text-sm"
            >
              Our Arsenal
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-display font-bold text-white uppercase mt-2"
            >
              Choose Your <span className="text-brand-red drop-shadow-[0_0_15px_rgba(230,0,0,0.5)]">Weapon</span>
            </motion.h2>
          </div>
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="hidden md:block"
          >
              <div className="w-24 h-1 bg-brand-red"></div>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[400px] rounded-xl overflow-hidden cursor-pointer border border-white/10 bg-[#0a0a0a]"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-80" />
                {/* Red Overlay on Hover */}
                <div className="absolute inset-0 bg-brand-red/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                
                {/* Top Icon */}
                <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md p-3 rounded-full text-white group-hover:bg-brand-red group-hover:text-black transition-colors duration-300">
                  <service.icon className="w-6 h-6" />
                </div>

                <div className="transform transition-transform duration-500 group-hover:translate-y-[-10px]">
                    <h3 className="text-3xl font-display font-bold uppercase text-white mb-2 flex items-center gap-3">
                        {service.title}
                        <ArrowUpRight className="w-6 h-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-brand-red" />
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base max-w-md mb-4 group-hover:text-gray-200 transition-colors">
                        {service.description}
                    </p>
                    <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <span className="text-brand-red font-bold uppercase tracking-wider text-sm">{service.price}</span>
                        <div className="h-px w-12 bg-white/20"></div>
                    </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-left {
          animation: marquee-left 60s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ServicesSection;