import React, { useRef } from 'react';
import { Leaf, Users, UserCheck, Layout, Zap, Activity } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const features = [
  { icon: Leaf, title: "Nutrition Guidance", desc: "Customized meal plans fueling your specific metabolic needs." },
  { icon: UserCheck, title: "Expert Trainers", desc: "Elite coaching from certified professionals who push your limits." },
  { icon: Users, title: "Community Support", desc: "Join a tribe of like-minded warriors committed to growth." },
  { icon: Layout, title: "Next-Level Spaces", desc: "State-of-the-art equipment in a high-energy atmosphere." },
  { icon: Zap, title: "Hyper-Recovery", desc: "Advanced cryotherapy, infrared saunas, and plunge pools to accelerate repair." },
  { icon: Activity, title: "Biometric Data", desc: "Real-time performance analytics synced directly to your smart ecosystem." },
];

const FeaturesSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax Setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax movements - Pure Transforms (GPU friendly)
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const fogY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={containerRef} className="relative w-full py-24 md:py-32 bg-brand-dark overflow-hidden">
      
      {/* --- 1. Background Layers (Gradients & Fog) --- */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
        {/* Intense Red Glow - Top Right */}
        <div className="absolute top-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-[radial-gradient(circle,rgba(230,0,0,0.15)_0%,rgba(0,0,0,0)_60%)] will-change-transform mix-blend-screen" />
        
        {/* Intense Red Glow - Bottom Left */}
        <div className="absolute bottom-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-[radial-gradient(circle,rgba(200,0,0,0.15)_0%,rgba(0,0,0,0)_60%)] will-change-transform mix-blend-screen" />
        
        {/* Central Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] bg-[radial-gradient(circle,rgba(150,0,0,0.08)_0%,rgba(0,0,0,0)_70%)] will-change-transform mix-blend-screen" />
      </motion.div>

      <motion.div style={{ y: fogY }} className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute top-[-10%] -left-[10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_50%)]" />
        <div className="absolute top-[40%] -right-[10%] w-[100%] h-[100%] bg-[radial-gradient(ellipse_at_center,rgba(200,0,0,0.05)_0%,transparent_50%)]" />
      </motion.div>

      {/* --- 2. Dynamic Background Marquee (Now Layered correctly) --- */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full z-[1] overflow-hidden pointer-events-none select-none">
         <div className="flex whitespace-nowrap animate-marquee-right will-change-transform">
             {/* Increased opacity from 0.08 to 0.2 for clear visibility */}
             <span className="text-[18vw] font-display font-black italic text-transparent px-10" style={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.2)' }}>
                PERFORMANCE • PRECISION • POWER • 
             </span>
             <span className="text-[18vw] font-display font-black italic text-transparent px-10" style={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.2)' }}>
                PERFORMANCE • PRECISION • POWER • 
             </span>
         </div>
      </div>

      {/* --- 3. Grain Overlay --- */}
      <div className="absolute inset-0 z-[2] opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] pointer-events-none mix-blend-overlay"></div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        
        {/* Editorial Header */}
        <div className="mb-20 flex flex-col md:flex-row items-end justify-between gap-8 border-b border-white/10 pb-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter text-white leading-[0.9]">
              Built to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-red-900">Dominate</span>
            </h2>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="max-w-md text-right md:text-left"
          >
             <p className="text-gray-400 text-sm font-medium tracking-wider uppercase border-l-2 border-brand-red pl-4">
                We don't just sell memberships. We provide the blueprint for your ultimate physical evolution.
             </p>
          </motion.div>
        </div>

        {/* Main Feature Block */}
        <motion.div 
            style={{ y: contentY }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full bg-[#0a0a0a] rounded-[2rem] overflow-hidden shadow-2xl group border border-white/5"
        >
            <div className="flex flex-col lg:flex-row min-h-[700px]">
                
                {/* Left: Modern Grid Layout */}
                <div className="flex-1 p-0 md:p-0 lg:p-0 relative z-20 bg-gradient-to-br from-[#120505] to-black">
                    {/* Subtle red mesh gradient in background of card */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(230,0,0,0.05),transparent_40%)] pointer-events-none" />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border-b border-white/5">
                        {features.map((feature, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * index }}
                                className="bg-[#0a0a0a] p-8 lg:p-10 group/item hover:bg-[#0f0f0f] transition-colors duration-500 relative overflow-hidden flex flex-col justify-between h-full min-h-[220px]"
                            >
                                {/* Stylish Index Number */}
                                <div className="absolute top-6 right-6 font-display text-4xl font-bold text-white/5 group-hover/item:text-brand-red/10 transition-colors duration-500 select-none">
                                    0{index + 1}
                                </div>

                                {/* Hover Reveal Line */}
                                <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-red transform -translate-x-full group-hover/item:translate-x-0 transition-transform duration-500 ease-out" />
                                
                                <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/5 text-gray-300 group-hover/item:text-white group-hover/item:bg-brand-red transition-all duration-300 shadow-none group-hover/item:shadow-[0_0_20px_rgba(230,0,0,0.4)]">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                
                                <div>
                                    <h3 className="font-display font-bold text-xl uppercase tracking-wider text-white mb-2 group-hover/item:translate-x-1 transition-transform duration-300">
                                        {feature.title}
                                    </h3>
                                    
                                    <p className="text-sm text-gray-500 font-medium leading-relaxed group-hover/item:text-gray-400 transition-colors">
                                        {feature.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right: Color Graded Image */}
                <div className="relative w-full lg:w-[40%] h-[500px] lg:h-auto overflow-hidden">
                    {/* The Image */}
                    <motion.img 
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.8 }}
                        src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop" 
                        alt="Bodybuilder" 
                        className="absolute inset-0 w-full h-full object-cover object-center grayscale brightness-75 contrast-125"
                    />
                    
                    {/* COLOR GRADING OVERLAYS - Simplified for performance */}
                    <div className="absolute inset-0 bg-red-900 mix-blend-multiply opacity-50 pointer-events-none z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90 z-20" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent z-20 hidden lg:block" />

                    {/* Badge */}
                    <div className="absolute bottom-8 right-8 z-30">
                        <div className="w-24 h-24 rounded-full border border-white/20 backdrop-blur-md bg-black/30 flex items-center justify-center animate-spin-slow group-hover:border-brand-red/50 transition-colors duration-500">
                             <div className="text-[10px] font-display uppercase tracking-widest text-white absolute w-full h-full">
                                <svg viewBox="0 0 100 100" className="w-full h-full p-2">
                                    <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                                    <text>
                                        <textPath href="#curve" className="fill-white font-bold">
                                            • EST. 2024 • PURE STRENGTH 
                                        </textPath>
                                    </text>
                                </svg>
                             </div>
                             <Users className="w-6 h-6 text-brand-red" />
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
        
        <style>{`
            .animate-spin-slow {
                animation: spin 12s linear infinite;
            }
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
            @keyframes marquee-right {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
            .animate-marquee-right {
              animation: marquee-right 70s linear infinite;
            }
        `}</style>

      </div>
    </section>
  );
};

export default FeaturesSection;