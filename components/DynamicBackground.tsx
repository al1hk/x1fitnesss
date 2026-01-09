import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const DynamicBackground: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Smooth spring animation for the mouse follower
  const springX = useSpring(mouseX, { stiffness: 250, damping: 25, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 250, damping: 25, mass: 0.5 });

  // Handle Mouse Move for Spring
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Particle System Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        initParticles();
    };

    class Particle {
        x: number;
        y: number;
        vx: number;
        vy: number;
        size: number;
        color: string;

        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.size = Math.random() * 1.5;
            this.color = Math.random() > 0.8
                ? `rgba(230, 0, 0, ${Math.random() * 0.5 + 0.2})`
                : `rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1})`;
        }

        update(mouse: { x: number, y: number }) {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x > width) this.x = 0;
            else if (this.x < 0) this.x = width;
            if (this.y > height) this.y = 0;
            else if (this.y < 0) this.y = height;

            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const maxDistance = 150;

            if (distance < maxDistance) {
                const force = (maxDistance - distance) / maxDistance;
                this.x -= (dx / distance) * force * 2;
                this.y -= (dy / distance) * force * 2;
            }
        }

        draw() {
            if (!ctx) return;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const initParticles = () => {
        particles = [];
        const densityFactor = 20000; // Increased factor to reduce particle count
        const numberOfParticles = (width * height) / densityFactor;
        for (let i = 0; i < numberOfParticles; i++) {
            particles.push(new Particle());
        }
    };

    const animate = () => {
        if (!ctx) return;
        ctx.clearRect(0, 0, width, height);
        
        const currentMouse = { x: mouseX.get(), y: mouseY.get() };

        particles.forEach(particle => {
            particle.update(currentMouse);
            particle.draw();
        });

        // The connect() function was removed as it's the main source of performance issues.
        // connect(); 

        animationFrameId = requestAnimationFrame(animate);
    };

    // This function is commented out for performance optimization.
    /*
    const connect = () => {
        if (!ctx) return;
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const distance = dx * dx + dy * dy;

                if (distance < (width/7) * (height/7) * 0.005) { // Connection distance threshold
                    const opacity = 1 - (distance / 10000); // 100 * 100 distance
                    if (opacity > 0) {
                        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.1})`; // Very faint lines
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }
    };
    */

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
        window.removeEventListener('resize', resize);
        cancelAnimationFrame(animationFrameId);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 z-[35] pointer-events-none overflow-hidden">
      
      {/* Particle Canvas Layer */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full mix-blend-screen opacity-50"
      />

      {/* 
         1. Mouse Follower Spotlight 
         Uses mix-blend-mode: screen to "light up" the dark backgrounds of the sections beneath it.
      */}
      <motion.div
        className="absolute top-0 left-0 w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(230,0,0,0.25)_0%,rgba(0,0,0,0)_60%)] mix-blend-screen will-change-transform"
        style={{ 
            x: springX, 
            y: springY, 
            translateX: '-50%', 
            translateY: '-50%' 
        }}
      />
      
      {/* 
         2. Ambient Moving Gradients 
         Very subtle, large blobs that drift to make the page feel "alive" even without interaction.
      */}
      <div className="absolute inset-0 opacity-30 mix-blend-screen">
          <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] bg-[radial-gradient(circle,rgba(100,0,0,0.08)_0%,transparent_60%)] animate-float-slow" />
          <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] bg-[radial-gradient(circle,rgba(60,0,0,0.08)_0%,transparent_60%)] animate-float-slower" />
      </div>

      <style>{`
        @keyframes float-slow {
            0% { transform: translate(0, 0); }
            50% { transform: translate(-30px, 20px); }
            100% { transform: translate(0, 0); }
        }
        @keyframes float-slower {
            0% { transform: translate(0, 0); }
            50% { transform: translate(40px, -30px); }
            100% { transform: translate(0, 0); }
        }
        .animate-float-slow {
            animation: float-slow 15s ease-in-out infinite;
        }
        .animate-float-slower {
            animation: float-slower 20s ease-in-out infinite reverse;
        }
      `}</style>
    </div>
  );
};

export default DynamicBackground;