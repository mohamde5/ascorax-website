import React, { useEffect, useState } from 'react';

export const Ambient3DBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates from -1 to 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden -z-20">
      {/* 3D Cyber Grid */}
      <div 
        className="absolute inset-0 opacity-[0.07] transition-transform duration-700 ease-out"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(168, 85, 247, 0.4) 1px, transparent 0),
            linear-gradient(rgba(123, 44, 245, 0.1) 1px, transparent 0),
            linear-gradient(90deg, rgba(123, 44, 245, 0.1) 1px, transparent 0)
          `,
          backgroundSize: '40px 40px, 40px 40px, 40px 40px',
          transform: `perspective(1000px) rotateX(${60 + mousePos.y * 3}deg) rotateZ(${mousePos.x * 2}deg) translateY(-100px) scale(1.5)`,
          transformOrigin: 'top center',
        }}
      />

      {/* Radial depth vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070110] via-transparent to-[#0B0116]" />

      {/* Floating 3D Shape 1: Metallic Purple Sphere */}
      <div
        className="absolute rounded-full w-96 h-96 blur-[120px] bg-brand-secondary/20 transition-transform duration-500 ease-out"
        style={{
          top: '15%',
          left: '10%',
          transform: `translate3d(${mousePos.x * -40}px, ${mousePos.y * -40}px, 0)`,
        }}
      />

      {/* Floating 3D Shape 2: Neon Accent Glow */}
      <div
        className="absolute rounded-full w-80 h-80 blur-[130px] bg-brand-accent/20 transition-transform duration-500 ease-out"
        style={{
          bottom: '25%',
          right: '15%',
          transform: `translate3d(${mousePos.x * 50}px, ${mousePos.y * 50}px, 0)`,
        }}
      />

      {/* Beautiful High-contrast Glassmorphic 3D Spheres (Foreground Parallax) */}
      
      {/* Glossy Glass Sphere A */}
      <div 
        className="absolute w-40 h-40 rounded-full border border-white/10 shadow-[inset_0_4px_12px_rgba(255,255,255,0.15)] bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-[3px] transition-transform duration-300 ease-out animate-pulse"
        style={{
          top: '25%',
          left: '7%',
          transform: `translate3d(${mousePos.x * -70}px, ${mousePos.y * -70}px, 0) rotate(${mousePos.x * 25}deg)`,
          boxShadow: '0 20px 50px rgba(0,0,0,0.3), inset 0 20px 30px rgba(255,255,255,0.15)',
        }}
      >
        {/* Shiny specular highlight */}
        <div className="absolute top-4 left-6 w-8 h-4 rounded-full bg-white/20 blur-[1px] rotate-[-25deg]" />
      </div>

      {/* Glowing Neon Ring B */}
      <div 
        className="absolute w-56 h-56 rounded-full border-[8px] border-double border-brand-accent/20 shadow-[0_0_30px_rgba(168,85,247,0.1)] transition-transform duration-300 ease-out animate-spin-slow"
        style={{
          bottom: '30%',
          left: '20%',
          transform: `translate3d(${mousePos.x * 30}px, ${mousePos.y * 30}px, 0) rotate(${45 + mousePos.y * 15}deg)`,
        }}
      />

      {/* Glass Orb C */}
      <div 
        className="absolute w-24 h-24 rounded-full border border-white/10 shadow-[inset_0_4px_12px_rgba(255,255,255,0.15)] bg-gradient-to-b from-brand-secondary/10 to-brand-primary/0 backdrop-blur-[2px] transition-transform duration-300 ease-out"
        style={{
          top: '65%',
          right: '8%',
          transform: `translate3d(${mousePos.x * -90}px, ${mousePos.y * -90}px, 0)`,
          boxShadow: '0 15px 35px rgba(123,44,245,0.15), inset 0 10px 15px rgba(255,255,255,0.1)',
        }}
      >
        <div className="absolute top-2 left-3 w-5 h-2.5 rounded-full bg-white/25 blur-[1px] rotate-[-25deg]" />
      </div>

      {/* Cyber Torus Shape D */}
      <div 
        className="absolute w-32 h-32 rounded-xl border border-brand-secondary/30 bg-[#120429]/40 backdrop-blur-md transition-transform duration-500 ease-out animate-bounce-slow"
        style={{
          top: '40%',
          right: '18%',
          transform: `translate3d(${mousePos.x * 40}px, ${mousePos.y * 40}px, 0) rotateX(${mousePos.y * 45}deg) rotateY(${mousePos.x * 45}deg)`,
          transformStyle: 'preserve-3d',
          boxShadow: '0 25px 50px rgba(0,0,0,0.5), 0 0 15px rgba(168,85,247,0.25)',
        }}
      >
        <div className="absolute inset-2 border border-brand-accent/20 rounded-lg flex items-center justify-center font-mono text-[9px] text-brand-accent/50">
          3D MATRIX
        </div>
      </div>
    </div>
  );
};
export default Ambient3DBackground;
