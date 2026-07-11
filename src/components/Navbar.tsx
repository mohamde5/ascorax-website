import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { WebsiteSettings, DesignSettings } from '../types';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  settings: WebsiteSettings;
  design: DesignSettings;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  onOpenInstagram: () => void;
  onTriggerEdit?: (type: 'settings', id: string, field: string) => void;
  isEditorActive?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  design,
  onNavigate,
  activeSection,
  onOpenInstagram,
  onTriggerEdit,
  isEditorActive = false,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Why Us', id: 'section-why-us' },
    { label: 'Growth Solutions', id: 'section-services' },
  ];

  const roundedClass = 
    design.borderRadius === 'none' ? 'rounded-none' :
    design.borderRadius === 'sm' ? 'rounded-sm' :
    design.borderRadius === 'md' ? 'rounded-md' :
    design.borderRadius === 'lg' ? 'rounded-lg' :
    design.borderRadius === 'xl' ? 'rounded-xl' :
    design.borderRadius === '2xl' ? 'rounded-2xl' : 'rounded-3xl';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0116]/80 backdrop-blur-xl border-b border-brand-primary/20 py-3 shadow-lg shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo and Brand Name */}
        <div 
          onClick={() => {
            if (isEditorActive && onTriggerEdit) {
              onTriggerEdit('settings', 'brandName', 'brandName');
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className={`flex items-center gap-3 cursor-pointer group select-none p-1.5 transition-all ${
            isEditorActive ? 'hover:outline-2 hover:outline-dashed hover:outline-purple-500 rounded' : ''
          }`}
        >
          <Logo size={42} glow={true} logoUrl={settings.logoUrl} />
          <span className="font-display text-xl font-bold tracking-wider text-white flex items-center gap-1.5">
            {settings.brandName}
            <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary inline-block animate-pulse" />
          </span>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 relative py-1.5 ${
                activeSection === link.id
                  ? 'text-white font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-secondary to-purple-400 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={onOpenInstagram}
            style={{ 
              backgroundColor: design.secondaryColor,
              boxShadow: `0 0 15px ${design.secondaryColor}40`
            }}
            className={`px-5 py-2.5 text-sm font-semibold text-white flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all cursor-pointer ${roundedClass}`}
          >
            Start Project
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white hover:text-brand-accent transition-colors p-2"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0F031C] border-b border-brand-primary/30"
          >
            <div className="px-6 py-6 flex flex-col gap-4 text-center">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-base py-2 font-medium transition-colors border-b border-brand-primary/10 ${
                    activeSection === link.id ? 'text-brand-accent' : 'text-gray-400'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  onOpenInstagram();
                  setMobileMenuOpen(false);
                }}
                style={{ backgroundColor: design.secondaryColor }}
                className={`w-full py-3 mt-2 text-sm font-semibold text-white flex items-center justify-center gap-2 ${roundedClass}`}
              >
                Start Project
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
