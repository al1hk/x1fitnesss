import React, { useRef } from 'react';
import { Clock, Flame, Activity, Dumbbell } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FloatingCard from './FloatingCard';
import heroImage from '../assets/heroimage.png';

const Hero: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-end md:justify-center bg-brand-dark">
      
      {/* 1. Background Marquee (Looping Text) - Low Opacity */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none opacity-10 select-none overflow-hidden">
        <div className="absolute w-full rotate-[-5deg] scale-125">
             {/* CSS-based marquee for better performance */}
            <div className="flex whitespace-nowrap animate-marquee-slow will-change-transform">
                <span className="text-[15vw] md:text-[12vw] font-display font-bold uppercase italic text-outline-red px-4">
                    Obsession • Focus • Grit •
                </span>
                <span className="text-[15vw] md:text-[12vw] font-display font-bold uppercase italic text-outline-red px-4">
                    Obsession • Focus • Grit •
                </span>
            </div>
            <div className="flex whitespace-nowrap animate-marquee-reverse-slow mt-[-4vw] will-change-transform">
                <span className="text-[15vw] md:text-[12vw] font-display font-bold uppercase italic text-transparent stroke-white px-4" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.15)' }}>
                    Unstoppable • Relentless • Iron •
                </span>
                <span className="text-[15vw] md:text-[12vw] font-display font-bold uppercase italic text-transparent stroke-white px-4" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.15)' }}>
                    Unstoppable • Relentless • Iron •
                </span>
            </div>
        </div>
      </div>

      {/* 2. Central Red Glow - Optimized (Gradient instead of Blur Filter) */}
      <motion.div 
        style={{ scale: useTransform(scrollYProgress, [0, 1], [1, 1.2]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] rounded-full pointer-events-none z-0 mix-blend-screen will-change-transform"
      >
        <div className="w-full h-full bg-[radial-gradient(circle,rgba(230,0,0,0.3)_0%,rgba(0,0,0,0)_70%)]"></div>
      </motion.div>
      
      {/* 3. Main Headline - Massive Size for Visibility */}
      <motion.div 
        style={{ y: textY, opacity }}
        className="absolute top-[12%] md:top-[18%] w-full flex flex-col items-center z-10 pointer-events-auto select-none px-4 will-change-transform"
      >
        <h1 className="font-display font-bold uppercase text-[18vw] md:text-[15vw] leading-[0.85] tracking-tighter text-center cursor-default w-full">
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 drop-shadow-2xl">
            Redefine
          </span>
          <span className="block text-brand-red drop-shadow-[0_0_30px_rgba(230,0,0,0.6)]">
            Your Limits
          </span>
        </h1>
      </motion.div>

      {/* 4. Main Character Image */}
      <motion.div 
        style={{ y: imageY }}
        className="absolute bottom-0 z-20 h-[70vh] md:h-[90vh] w-full max-w-6xl flex items-end justify-center pointer-events-none will-change-transform"
      >
        <img 
          src={heroImage}
          alt="Fitness trainer posing"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain object-bottom"
          style={{
            filter: 'grayscale(100%) contrast(1.1) brightness(0.8) drop-shadow(0 0 30px rgba(0,0,0,0.5))',
            maskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
          }}
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      </motion.div>

      {/* 5. Floating Info Cards */}
      <motion.div 
        style={{ y: imageY }}
        className="absolute inset-0 z-30 w-full h-full max-w-7xl mx-auto pointer-events-none"
      >
        {/* Top Left */}
        <div className="absolute top-[30%] left-[2%] md:left-[10%] lg:left-[15%] animate-float-slow will-change-transform">
            <FloatingCard 
                icon={<Clock className="w-5 h-5" />} 
                label="Status" 
                value="OPEN 24/7" 
            />
        </div>

        {/* Bottom Left */}
        <div className="absolute bottom-[15%] left-[5%] md:left-[15%] lg:left-[20%] animate-float-delayed will-change-transform">
            <FloatingCard 
                icon={<Flame className="w-5 h-5" />} 
                label="Avg Burn" 
                value="800 KCAL" 
            />
        </div>

        {/* Top Right */}
        <div className="absolute top-[30%] right-[2%] md:right-[10%] lg:right-[15%] animate-float-reverse will-change-transform">
            <FloatingCard 
                icon={<Activity className="w-5 h-5" />} 
                label="Zone" 
                value="HIIT" 
            />
        </div>

        {/* Bottom Right */}
        <div className="absolute bottom-[15%] right-[5%] md:right-[15%] lg:right-[20%] animate-float-slow will-change-transform">
            <FloatingCard 
                icon={<Dumbbell className="w-5 h-5" />} 
                label="Facility" 
                value="PRO GYM" 
            />
        </div>
      </motion.div>

      {/* 6. Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 animate-bounce will-change-transform"
      >
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-red to-transparent"></div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-brand-red font-bold">Scroll</span>
      </motion.div>

      {/* CSS Styles for Animations */}
      <style>{`
        .text-outline-red {
          -webkit-text-stroke: 1px rgba(230, 0, 0, 0.3);
          color: transparent;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-slow {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee-reverse-slow {
          animation: marquee-reverse 45s linear infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float-slow {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 7s ease-in-out infinite 1.5s;
        }
        .animate-float-reverse {
          animation: float 8s ease-in-out infinite reverse;
        }
        /* Hardware acceleration helper */
        .will-change-transform {
          will-change: transform;
          transform: translateZ(0);
        }
      `}</style>
    </section>
  );
};

export default Hero;