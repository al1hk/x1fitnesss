import React from 'react';

interface FloatingCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const FloatingCard: React.FC<FloatingCardProps> = ({ icon, label, value }) => {
  return (
    <div className="relative group cursor-none pointer-events-auto select-none">
      {/* Card Container */}
      <div className="relative overflow-hidden bg-black/40 backdrop-blur-xl border border-white/10 p-5 min-w-[160px] rounded-sm transition-all duration-500 hover:border-brand-red/50 hover:bg-black/60 hover:translate-y-[-5px] group-hover:shadow-[0_10px_40px_rgba(230,0,0,0.15)]">
        
        {/* Animated sheen effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-150%] skew-x-[-20deg] group-hover:animate-sheen pointer-events-none" />
        
        {/* Top accent line that grows */}
        <div className="absolute top-0 left-0 w-0 h-[2px] bg-brand-red transition-all duration-500 group-hover:w-full" />
        
        {/* Content */}
        <div className="flex flex-col gap-3 relative z-10">
            <div className="flex items-center justify-between">
                <div className="p-2 bg-white/5 rounded-md text-brand-red group-hover:text-white group-hover:bg-brand-red transition-colors duration-300">
                    {icon}
                </div>
                {/* Pulsing Status Dot */}
                <div className="flex items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-brand-red animate-ping" />
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                </div>
            </div>
            
            <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold group-hover:text-brand-red transition-colors duration-300">{label}</span>
                <div className="text-2xl md:text-3xl font-display font-bold text-white mt-1 tracking-wide group-hover:tracking-wider transition-all duration-300">
                    {value}
                </div>
            </div>
        </div>
      </div>
      
      {/* CSS for sheen animation */}
      <style>{`
        @keyframes sheen {
            0% { transform: translateX(-150%) skewX(-20deg); }
            100% { transform: translateX(150%) skewX(-20deg); }
        }
        .animate-sheen {
            animation: sheen 1s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default FloatingCard;