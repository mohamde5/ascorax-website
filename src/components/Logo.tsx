import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
  logoUrl?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 48, glow = true, logoUrl }) => {
  const currentLogo = logoUrl || "/src/assets/images/logo_3d_1783709031669.jpg";
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {/* 3D Radiant Background Glow */}
      {glow && (
        <div 
          className="absolute inset-0 rounded-full bg-brand-secondary/40 blur-2xl animate-pulse"
          style={{ width: size * 1.6, height: size * 1.6 }}
        />
      )}

      {/* Actual 3D Logo Image */}
      <img
        src={currentLogo}
        alt="Ascorax 3D Logo"
        referrerPolicy="no-referrer"
        className="relative z-10 w-full h-full rounded-full object-cover shadow-[0_0_25px_rgba(168,85,247,0.5)] border border-brand-primary/20 transition-transform duration-500 hover:scale-110 active:scale-95"
      />
    </div>
  );
};

export default Logo;
