import React, { useState } from 'react';
import { SectionData, ServiceData, ProjectData, VideoAsset, ImageAsset, TestimonialData, FaqData, WebsiteSettings, DesignSettings } from '../types';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SectionRendererProps {
  sections: SectionData[];
  services: ServiceData[];
  projects: ProjectData[];
  videos: VideoAsset[];
  images: ImageAsset[];
  testimonials: TestimonialData[];
  faqs: FaqData[];
  settings: WebsiteSettings;
  design: DesignSettings;
  onProjectClick: (project: ProjectData) => void;
  onVideoClick: (video: VideoAsset) => void;
  onOpenInstagram: () => void;
  onOpenWhatsApp: () => void;
  onOpenTiktok: () => void;
  onTriggerEdit?: (type: string, id: string, field?: string) => void;
  isEditorActive?: boolean;
  onAdminClick?: () => void;
  onServiceClick?: (service: ServiceData) => void;
}

// Helper to resolve icon dynamically from Lucide library
const DynamicIcon = ({ name, className = "w-6 h-6" }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
};

const TiktokIcon = (Icons as any).Tiktok || ((props: any) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
));

// Interactive 3D Perspective Card (Adds physical depth on hover)
const PerspectiveCard = ({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void; key?: any }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    setRotateY((x - xc) / 14); // subtle perspective factor
    setRotateX(-(y - yc) / 14);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.15s ease-out, border-color 0.25s, box-shadow 0.25s',
      }}
      className={className}
    >
      {children}
    </div>
  );
};

export const SectionRenderer: React.FC<SectionRendererProps> = ({
  sections,
  services,
  projects,
  videos,
  images,
  testimonials,
  faqs,
  settings,
  design,
  onProjectClick,
  onVideoClick,
  onOpenInstagram,
  onOpenWhatsApp,
  onOpenTiktok,
  onTriggerEdit,
  isEditorActive = false,
  onAdminClick,
  onServiceClick,
}) => {
  const [portfolioFilter, setPortfolioFilter] = useState<string>('All');
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  // Sorting based on structural order
  const sortedSections = [...sections]
    .filter((s) => s.isVisible && s.type !== 'portfolio' && s.type !== 'videos')
    .sort((a, b) => a.order - b.order);

  const roundedClass = 
    design.borderRadius === 'none' ? 'rounded-none' :
    design.borderRadius === 'sm' ? 'rounded-sm' :
    design.borderRadius === 'md' ? 'rounded-md' :
    design.borderRadius === 'lg' ? 'rounded-lg' :
    design.borderRadius === 'xl' ? 'rounded-xl' :
    design.borderRadius === '2xl' ? 'rounded-2xl' : 'rounded-3xl';

  // Animation constants based on speed setting
  const duration = 
    design.animationSpeed === 'slow' ? 0.8 :
    design.animationSpeed === 'fast' ? 0.3 : 0.55;

  const glassBgClass = 
    design.glassmorphismForce === 'low' ? 'bg-black/20 backdrop-blur-sm' :
    design.glassmorphismForce === 'high' ? 'bg-[#15072B]/75 backdrop-blur-2xl border border-brand-primary/40' :
    'bg-[#110524]/50 backdrop-blur-md border border-brand-primary/20';

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {sortedSections.map((sect) => {
        const editableProps = (field: string) => {
          if (!isEditorActive || !onTriggerEdit) return {};
          return {
            onClick: (e: React.MouseEvent) => {
              e.stopPropagation();
              onTriggerEdit('section', sect.id, field);
            },
            className: `cursor-pointer transition-all hover:outline-2 hover:outline-dashed hover:outline-purple-500 rounded p-1 relative group`
          };
        };

        const renderSectionGlow = () => {
          if (!sect.style.backgroundGlow) return null;
          return (
            <div className="absolute pointer-events-none -z-10 w-[500px] h-[500px] bg-brand-secondary/15 rounded-full blur-[160px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-neon-pulse" />
          );
        };

        // -------------------------------------------------------------
        // HERO SECTION
        // -------------------------------------------------------------
        if (sect.type === 'hero') {
          return (
            <section
              key={sect.id}
              id={sect.id}
              className="relative min-h-[90vh] flex items-center pt-28 px-6 md:px-12 max-w-7xl mx-auto"
            >
              {renderSectionGlow()}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
                
                {/* Left Column: Premium Text & Call to Action */}
                <div className="lg:col-span-7 order-1 space-y-8 text-center lg:text-left">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration }}
                    className="space-y-4"
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/30 border border-brand-secondary/30 text-brand-accent text-xs font-semibold tracking-wider uppercase font-mono mb-2">
                      <Icons.Sparkles className="w-3.5 h-3.5 text-brand-secondary" />
                      We don't sell design. We build growth systems.
                    </div>
                    
                    <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
                      <span {...editableProps('title')}>{sect.title}</span>
                      <br />
                      <span 
                        style={{ color: design.secondaryColor }} 
                        className="bg-clip-text text-transparent bg-gradient-to-r from-brand-secondary to-purple-300 drop-shadow-[0_0_15px_rgba(123,44,245,0.2)]"
                        {...editableProps('subtitle')}
                      >
                        {sect.subtitle}
                      </span>
                    </h1>
                    
                    <p 
                      className="text-gray-300 max-w-2xl mx-auto lg:mr-0 lg:ml-0 text-base md:text-lg leading-relaxed pt-2"
                      {...editableProps('description')}
                    >
                      {sect.description}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration }}
                    className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 items-center"
                  >
                    {sect.btn1Text && (
                      <button
                        onClick={onOpenInstagram}
                        style={{ 
                          backgroundColor: design.secondaryColor,
                          boxShadow: `0 0 20px ${design.secondaryColor}50`
                        }}
                        className={`w-full sm:w-auto px-8 py-4 text-base font-bold text-white flex items-center justify-center gap-2 hover:brightness-110 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer ${roundedClass}`}
                      >
                        <span {...editableProps('btn1Text')}>{sect.btn1Text}</span>
                        <Icons.ArrowUpRight className="w-5 h-5" />
                      </button>
                    )}

                    {sect.btn2Text && (
                      <a
                        href={sect.btn2Link}
                        onClick={(e) => {
                          e.preventDefault();
                          const servicesSect = sections.find(s => s.type === 'services');
                          const targetId = servicesSect ? servicesSect.id : 'section-services';
                          const el = document.getElementById(targetId);
                          if (el) {
                            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }}
                        className={`w-full sm:w-auto px-8 py-4 text-base font-semibold text-gray-200 bg-white/5 hover:bg-white/10 hover:text-white border border-brand-primary/40 flex items-center justify-center gap-2 transition-all cursor-pointer ${roundedClass}`}
                      >
                        <span {...editableProps('btn2Text')}>{sect.btn2Text}</span>
                        <Icons.Compass className="w-5 h-5 text-brand-accent" />
                      </a>
                    )}
                  </motion.div>


                </div>

                {/* Right Column: Dynamic slow-rolling gallery (Superside Style with 3D Card Hover) */}
                <div className="lg:col-span-5 order-2 h-[450px] overflow-hidden relative rounded-2xl border border-brand-primary/20 bg-black/10 p-2 hidden sm:block">
                  <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#0B0116] to-transparent z-10 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0B0116] to-transparent z-10 pointer-events-none" />
                  
                  {/* Sliding Infinite Track */}
                  <div className="animate-[marquee_25s_linear_infinite] flex flex-col gap-4 py-4">
                    {/* Repeat the list of cover images for infinite scroll effect */}
                    {[...projects, ...projects].slice(0, 8).map((proj, idx) => (
                      <PerspectiveCard
                        key={idx}
                        onClick={() => onProjectClick(proj)}
                        className={`relative group overflow-hidden cursor-pointer aspect-[4/3] border border-brand-primary/25 ${roundedClass}`}
                      >
                        <img
                          src={proj.coverImage}
                          alt={proj.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                        <div className="absolute bottom-4 left-4 right-4 text-left">
                          <span className="text-[10px] font-mono font-medium text-brand-accent px-2 py-0.5 rounded-full bg-brand-primary/50 backdrop-blur border border-brand-primary/30">
                            {proj.category}
                          </span>
                          {proj.title && !['تصميم احترافي', 'فيديو إبداعي', 'مشروع تفاعلي', 'Professional Design', 'Creative Video', 'Interactive Project'].some(g => proj.title.includes(g)) && (
                            <h4 className="text-white font-semibold text-xs mt-1.5">{proj.title}</h4>
                          )}
                        </div>
                      </PerspectiveCard>
                    ))}
                  </div>

                  <style>{`
                    @keyframes marquee {
                      0% { transform: translateY(0); }
                      100% { transform: translateY(-50%); }
                    }
                  `}</style>
                </div>
              </div>
            </section>
          );
        }

        // -------------------------------------------------------------
        // SERVICES SECTION
        // -------------------------------------------------------------
        if (sect.type === 'services') {
          return (
            <section key={sect.id} id={sect.id} className="relative px-6 max-w-7xl mx-auto scroll-mt-24">
              {renderSectionGlow()}
              {/* Header */}
              <div className="text-center md:text-left mb-16 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary font-mono">
                  Ascorax Capabilities
                </span>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white" {...editableProps('title')}>
                  {sect.title}
                </h2>
                <p className="text-gray-400 max-w-2xl md:ml-0 leading-relaxed text-sm md:text-base" {...editableProps('description')}>
                  {sect.description}
                </p>
              </div>

              {/* Grid cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {services
                  .filter((s) => s.isVisible)
                  .sort((a, b) => a.order - b.order)
                  .map((service, index) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: duration, delay: index * 0.05 }}
                    >
                      <PerspectiveCard
                        onClick={() => {
                          if (isEditorActive && onTriggerEdit) {
                            onTriggerEdit('service', service.id, 'title');
                          } else if (onServiceClick) {
                            onServiceClick(service);
                          }
                        }}
                        className={`${glassBgClass} ${roundedClass} p-6 relative group hover:border-brand-secondary/40 transition-all hover:-translate-y-1.5 duration-300 flex flex-col justify-between cursor-pointer ${
                          isEditorActive ? 'hover:outline-2 hover:outline-dashed hover:outline-purple-500' : ''
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="p-3 w-12 h-12 rounded-xl bg-gradient-to-br from-[#2D1254] to-[#120524] border-t border-l border-white/20 border-b border-r border-black/40 text-brand-accent flex items-center justify-center shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.2),_0_8px_16px_rgba(0,0,0,0.6),_0_0_12px_rgba(123,44,245,0.3)] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(123,44,245,0.6),_inset_0_1px_1px_rgba(255,255,255,0.4)] transition-all duration-300">
                            <motion.div
                              animate={{ y: [0, -3, 0] }}
                              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                              className="flex items-center justify-center"
                            >
                              <DynamicIcon name={service.icon} className="w-5 h-5 text-brand-accent group-hover:text-white transition-colors" />
                            </motion.div>
                          </div>
                          <div className="space-y-1.5 text-left">
                            <h3 className="text-lg font-display font-bold text-white group-hover:text-brand-accent transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-xs text-gray-400 leading-relaxed">
                              {service.description}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-brand-primary/10 flex justify-between items-center flex-row">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isEditorActive && onTriggerEdit) {
                                onTriggerEdit('service', service.id, 'title');
                              } else if (onServiceClick) {
                                onServiceClick(service);
                              } else {
                                onOpenInstagram();
                              }
                            }}
                            className="text-xs font-semibold text-white group-hover:text-brand-accent flex items-center gap-1 hover:underline transition-colors cursor-pointer"
                          >
                            Learn More
                            <Icons.ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                          {service.price && (
                            <span className="text-xs font-mono font-medium text-brand-accent px-2.5 py-1 rounded bg-[#1D0835]/80 border border-brand-primary/25">
                              {service.price}
                            </span>
                          )}
                        </div>
                      </PerspectiveCard>
                    </motion.div>
                  ))}
              </div>
            </section>
          );
        }

        // -------------------------------------------------------------
        // WHY US SECTION
        // -------------------------------------------------------------
        if (sect.type === 'why-us') {
          const whyItems = [
            { icon: 'Shield', title: 'Quality First', desc: 'Every project is crafted with premium, uncompromising attention to detail.' },
            { icon: 'TrendingUp', title: 'Results Driven', desc: 'We build solutions focused on measurable, objective business growth.' },
            { icon: 'Cpu', title: 'AI Powered', desc: 'Modern high-tech workflows that deliver lightning-fast without sacrificing luxury.' },
            { icon: 'UserCheck', title: 'Reliable Partner', desc: 'Transparent founder communication and on-time secure delivery every time.' },
            { icon: 'Award', title: 'Creative Excellence', desc: 'Highly distinctive designs that make your business instantly stand out.' },
            { icon: 'Activity', title: 'Growth Focused', desc: 'We don\'t sell flat, empty design. We build synchronized conversion engines.' }
          ];

          return (
            <section key={sect.id} id={sect.id} className="relative px-6 max-w-7xl mx-auto scroll-mt-24">
              {renderSectionGlow()}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left Side: Big Content Card */}
                <div className="lg:col-span-5 order-1 space-y-6 text-center lg:text-left">
                  <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary font-mono">
                    Why Ascorax
                  </span>
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight" {...editableProps('title')}>
                    {sect.title}
                  </h2>
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base" {...editableProps('description')}>
                    {sect.description}
                  </p>
                  
                  {/* Luxury Quote */}
                  <div className="p-5 rounded-xl bg-brand-primary/20 border-l-4 border-brand-secondary text-left">
                    <p className="text-xs text-brand-accent italic leading-relaxed">
                      "Every pixel has an analytical purpose. We build aesthetic structures engineered to turn raw customer attention into scalable company revenue."
                    </p>
                  </div>
                </div>

                {/* Right Side: Dynamic Cards Grid */}
                <div className="lg:col-span-7 order-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {whyItems.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: duration, delay: idx * 0.05 }}
                    >
                      <PerspectiveCard
                        className={`${glassBgClass} ${roundedClass} p-5 text-left border border-brand-primary/10 hover:border-brand-secondary/35 transition-all h-full`}
                      >
                        <div className="flex items-center gap-3 mb-2.5 justify-start">
                          <div className="p-2 w-9 h-9 rounded-lg bg-gradient-to-br from-[#2D1254] to-[#120524] border-t border-l border-white/20 border-b border-r border-black/40 text-brand-accent flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),_0_4px_8px_rgba(0,0,0,0.5),_0_0_8px_rgba(123,44,245,0.2)] group-hover:scale-110 transition-all duration-300">
                            <motion.div
                              animate={{ y: [0, -2, 0] }}
                              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                              className="flex items-center justify-center"
                            >
                              <DynamicIcon name={item.icon} className="w-4 h-4 text-brand-secondary" />
                            </motion.div>
                          </div>
                          <h4 className="text-sm font-display font-bold text-white">{item.title}</h4>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
                      </PerspectiveCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        // -------------------------------------------------------------
        // PORTFOLIO SECTION
        // -------------------------------------------------------------
        if (sect.type === 'portfolio') {
          const categories = ['All', 'Social Media', 'Videos', 'Landing Pages', 'AI Ads', 'Product Images', 'Thumbnails'];
          const filteredProjects = portfolioFilter === 'All'
            ? projects.filter((p) => p.isVisible)
            : projects.filter((p) => p.isVisible && p.category === portfolioFilter);

          return (
            <section key={sect.id} id={sect.id} className="relative px-6 max-w-7xl mx-auto scroll-mt-24">
              {renderSectionGlow()}
              {/* Header */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-6">
                <div className="text-center md:text-left space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary font-mono">
                    Creative Portfolio
                  </span>
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-white" {...editableProps('title')}>
                    {sect.title}
                  </h2>
                </div>

                {/* Categories Tab slider */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar py-2 max-w-full justify-start">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setPortfolioFilter(cat)}
                      className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-300 rounded-full cursor-pointer ${
                        portfolioFilter === cat
                          ? 'bg-brand-secondary text-white shadow-md shadow-brand-secondary/35 font-semibold'
                          : 'bg-brand-primary/25 text-gray-400 hover:text-white hover:bg-brand-primary/45 border border-brand-primary/10'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid list of projects */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((proj) => (
                    <motion.div
                      layout
                      key={proj.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => {
                        if (isEditorActive && onTriggerEdit) {
                          onTriggerEdit('project', proj.id, 'title');
                        } else {
                          onProjectClick(proj);
                        }
                      }}
                      className={`${glassBgClass} ${roundedClass} overflow-hidden group border border-brand-primary/20 hover:border-brand-secondary/40 transition-all duration-300 shadow-lg cursor-pointer ${
                        isEditorActive ? 'hover:outline-2 hover:outline-dashed hover:outline-purple-500' : ''
                      }`}
                    >
                      {/* Image container */}
                      <div className="aspect-video relative overflow-hidden bg-black/40">
                        <img
                          src={proj.coverImage}
                          alt={proj.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="px-4 py-2 bg-brand-secondary/90 backdrop-blur rounded-full text-xs font-bold text-white flex items-center gap-1 shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                            View Project
                            <Icons.ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>

                      {/* Content details */}
                      <div className="p-5 text-left">
                        <span className="text-[10px] font-mono font-medium text-brand-accent px-2.5 py-0.5 rounded-full bg-brand-primary/40 border border-brand-primary/20">
                          {proj.category}
                        </span>
                        <h3 className="text-base font-display font-bold text-white mt-3 group-hover:text-brand-accent transition-colors">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-gray-400 mt-1.5 line-clamp-2">
                          {proj.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </section>
          );
        }

        // -------------------------------------------------------------
        // VIDEOS SECTION (REELS & CINEMATIC AI VIDEOS)
        // -------------------------------------------------------------
        if (sect.type === 'videos') {
          return (
            <section key={sect.id} id={sect.id} className="relative px-6 max-w-7xl mx-auto scroll-mt-24">
              {renderSectionGlow()}
              {/* Header */}
              <div className="text-center md:text-left mb-12 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary font-mono">
                  Cinematic Player
                </span>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white" {...editableProps('title')}>
                  {sect.title}
                </h2>
                <p className="text-gray-400 max-w-2xl md:ml-0 text-xs md:text-sm" {...editableProps('description')}>
                  {sect.description}
                </p>
              </div>

              {/* Grid of cinematic videos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos
                  .filter((v) => v.isVisible)
                  .sort((a, b) => a.order - b.order)
                  .map((vid) => (
                    <div
                      key={vid.id}
                      onClick={() => onVideoClick(vid)}
                      className={`${glassBgClass} ${roundedClass} overflow-hidden group relative aspect-[9/16] max-h-[500px] mx-auto w-full max-w-[280px] border border-brand-primary/20 hover:border-brand-secondary/40 transition-all duration-300 cursor-pointer shadow-xl`}
                    >
                      {/* Video Poster */}
                      <img
                        src={vid.coverImage}
                        alt={vid.title}
                        className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#040108]/90 via-[#040108]/20 to-transparent flex flex-col justify-between p-4" />
                      
                      {/* Category Badge on Top Left */}
                      <div className="absolute top-4 left-4 z-10">
                        <span className="text-[10px] font-mono font-medium text-brand-accent px-2 py-0.5 rounded-full bg-brand-primary/60 backdrop-blur border border-brand-primary/20 uppercase">
                          {vid.category}
                        </span>
                      </div>

                      {/* Play Hover Button */}
                      <div className="absolute inset-0 flex items-center justify-center z-10">
                        <div className="w-12 h-12 rounded-full bg-brand-secondary/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-brand-secondary transition-all">
                          <Icons.Play className="w-5 h-5 fill-white ml-0.5" />
                        </div>
                      </div>

                      {/* Title at the bottom */}
                      <div className="absolute bottom-4 left-4 right-4 text-left z-10">
                        <h4 className="text-sm font-semibold text-white drop-shadow">
                          {vid.title}
                        </h4>
                        <span className="text-[10px] text-brand-accent mt-0.5 inline-block font-mono">
                          TAP TO PLAY
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          );
        }

        // -------------------------------------------------------------
        // IMAGES SECTION (BEHANCE-STYLE GRID)
        // -------------------------------------------------------------
        if (sect.type === 'images') {
          return (
            <section key={sect.id} id={sect.id} className="relative px-6 max-w-7xl mx-auto scroll-mt-24">
              {renderSectionGlow()}
              {/* Header removed for minimalist layout */}

              {/* Masonry Layout */}
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                {images
                  .filter((i) => i.isVisible)
                  .sort((a, b) => a.order - b.order)
                  .map((img) => (
                    <PerspectiveCard
                      key={img.id}
                      className={`${glassBgClass} ${roundedClass} overflow-hidden group break-inside-avoid relative border border-brand-primary/15 hover:border-brand-secondary/35 transition-all duration-300 cursor-pointer shadow-md mb-6`}
                    >
                      <img
                        src={img.imageUrl}
                        alt={img.title}
                        className="w-full object-cover transition-transform duration-700 group-hover:scale-102"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <div className="text-left">
                          <h4 className="text-white font-semibold text-xs">{img.title}</h4>
                          <span className="text-[10px] text-brand-accent mt-1 inline-block font-mono">Ascorax Design Asset</span>
                        </div>
                      </div>
                    </PerspectiveCard>
                  ))}
              </div>
            </section>
          );
        }

        // -------------------------------------------------------------
        // STEPS SECTION (SIMPLE PROCESS)
        // -------------------------------------------------------------
        if (sect.type === 'steps') {
          const steps = [
            { num: '01', title: 'Tell us about your project.', desc: 'Share your vision with us in a quick chat on Instagram or WhatsApp so we can align with your business goals.' },
            { num: '02', title: 'We create the strategy.', desc: 'We build a customized visual and conversion strategy engineered to maximize your return on attention.' },
            { num: '03', title: 'We design and build.', desc: 'We design and develop high-precision, luxury creative digital assets powered by modern AI workflows.' },
            { num: '04', title: 'You receive high-quality assets.', desc: 'You receive stunning, high-converting digital assets that unlock rapid brand growth and multiply sales.' }
          ];

          return (
            <section key={sect.id} id={sect.id} className="relative px-6 max-w-7xl mx-auto scroll-mt-24">
              {renderSectionGlow()}
              {/* Header */}
              <div className="text-center md:text-left mb-16 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary font-mono">
                  Simple Process
                </span>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white" {...editableProps('title')}>
                  {sect.title}
                </h2>
                <p className="text-gray-400 max-w-2xl md:ml-0 text-xs md:text-sm" {...editableProps('description')}>
                  {sect.description}
                </p>
              </div>

              {/* Grid of steps */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                {steps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: duration, delay: idx * 0.08 }}
                    className="relative group text-center md:text-left"
                  >
                    {/* Number block */}
                    <div className="relative inline-block md:block mb-4">
                      <span className="text-5xl md:text-7xl font-display font-black bg-clip-text text-transparent bg-gradient-to-b from-brand-secondary/40 to-transparent select-none">
                        {step.num}
                      </span>
                      {idx < 3 && (
                        <div className="hidden md:block absolute top-1/2 -right-4 w-12 h-0.5 bg-brand-primary/20 z-0">
                          <div className="w-2 h-2 rounded-full bg-brand-secondary absolute -top-[3px] -left-1" />
                        </div>
                      )}
                    </div>

                    {/* Step Title & Details */}
                    <h3 className="text-sm font-semibold text-white tracking-wide font-display group-hover:text-brand-secondary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>
          );
        }

        // -------------------------------------------------------------
        // TESTIMONIALS SECTION
        // -------------------------------------------------------------
        if (sect.type === 'testimonials') {
          return (
            <section key={sect.id} id={sect.id} className="relative px-6 max-w-7xl mx-auto scroll-mt-24">
              {renderSectionGlow()}
              {/* Header removed for minimalist layout */}

              {/* Grid cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials
                  .filter((t) => t.isVisible)
                  .sort((a, b) => a.order - b.order)
                  .map((t, idx) => (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: duration, delay: idx * 0.05 }}
                      onClick={() => {
                        if (isEditorActive && onTriggerEdit) {
                          onTriggerEdit('testimonial', t.id, 'feedback');
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <PerspectiveCard
                        className={`${glassBgClass} ${roundedClass} p-6 border border-brand-primary/15 text-left flex flex-col justify-between h-full ${
                          isEditorActive ? 'hover:outline-2 hover:outline-dashed hover:outline-purple-500' : ''
                        }`}
                      >
                        <div className="space-y-4">
                          {/* Stars */}
                          <div className="flex gap-1 justify-start">
                            {[...Array(t.rating)].map((_, starIdx) => (
                              <Icons.Star key={starIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <p className="text-xs text-gray-300 leading-relaxed italic">
                            "{t.feedback}"
                          </p>
                        </div>

                        {/* Avatar Profile */}
                        <div className="flex items-center gap-3.5 mt-6 pt-4 border-t border-brand-primary/10 flex-row text-left">
                          <img
                            src={t.avatar}
                            alt={t.name}
                            className="w-10 h-10 rounded-full object-cover border border-brand-secondary"
                          />
                          <div>
                            <h4 className="text-xs font-semibold text-white">{t.name}</h4>
                            <span className="text-[10px] text-brand-accent/80 font-mono">{t.company}</span>
                          </div>
                        </div>
                      </PerspectiveCard>
                    </motion.div>
                  ))}
              </div>
            </section>
          );
        }

        // -------------------------------------------------------------
        // FAQ SECTION
        // -------------------------------------------------------------
        if (sect.type === 'faq') {
          return (
            <section key={sect.id} id={sect.id} className="relative px-6 max-w-4xl mx-auto scroll-mt-24">
              {renderSectionGlow()}
              {/* Header */}
              <div className="text-center md:text-left mb-12 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary font-mono">
                  Have Questions?
                </span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white" {...editableProps('title')}>
                  {sect.title}
                </h2>
              </div>

              {/* Accordions */}
              <div className="space-y-4 text-left">
                {faqs
                  .filter((f) => f.isVisible)
                  .sort((a, b) => a.order - b.order)
                  .map((faqItem) => {
                    const isOpen = activeFaq === faqItem.id;
                    return (
                      <div
                        key={faqItem.id}
                        onClick={() => {
                          if (isEditorActive && onTriggerEdit) {
                            onTriggerEdit('faq', faqItem.id, 'question');
                          } else {
                            setActiveFaq(isOpen ? null : faqItem.id);
                          }
                        }}
                        className={`${glassBgClass} ${roundedClass} border border-brand-primary/15 overflow-hidden transition-all duration-300 ${
                          isEditorActive ? 'hover:outline-2 hover:outline-dashed hover:outline-purple-500 cursor-pointer' : ''
                        }`}
                      >
                        {/* Accordion Trigger */}
                        <div className="p-5 flex items-center justify-between cursor-pointer select-none">
                          <h3 className="text-sm font-semibold text-white">
                            {faqItem.question}
                          </h3>
                          <div className={`p-1 rounded bg-brand-primary/30 text-brand-accent transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}>
                            <Icons.ChevronDown className="w-4 h-4" />
                          </div>
                        </div>

                        {/* Accordion Body */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="border-t border-brand-primary/10 bg-[#0A0114]/40"
                            >
                              <div className="p-5 text-xs text-gray-400 leading-relaxed">
                                {faqItem.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
              </div>
            </section>
          );
        }

        // -------------------------------------------------------------
        // FOOTER CALL TO ACTION & BRAND FOOTER
        // -------------------------------------------------------------
        if (sect.type === 'footer') {
          return (
            <section
              key={sect.id}
              id={sect.id}
              className="relative max-w-7xl mx-auto px-6"
            >
              {renderSectionGlow()}
              
              {/* Floating Large Banner */}
              <div className={`p-8 md:p-16 bg-gradient-to-r from-[#2C0051]/30 to-[#7B2CF5]/10 border border-brand-secondary/35 text-center space-y-6 flex flex-col items-center justify-center overflow-hidden relative ${roundedClass}`}>
                
                {/* Background decorative vector */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-secondary/25 rounded-full filter blur-[100px] pointer-events-none -z-10" />

                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent font-mono">
                  Scale Your Business Now
                </span>
                
                <h2 className="text-3xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-tight max-w-3xl">
                  <span {...editableProps('title')}>{sect.title}</span>
                  <br />
                  <span 
                    style={{ color: design.secondaryColor }}
                    className="bg-clip-text text-transparent bg-gradient-to-r from-brand-secondary to-purple-300 drop-shadow-[0_0_15px_rgba(123,44,245,0.25)]"
                    {...editableProps('subtitle')}
                  >
                    {sect.subtitle}
                  </span>
                </h2>

                <p 
                  className="text-gray-300 text-sm md:text-base max-w-xl leading-relaxed"
                  {...editableProps('description')}
                >
                  {sect.description}
                </p>

                <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center">
                  <button
                    onClick={onOpenInstagram}
                    style={{ 
                      backgroundColor: design.secondaryColor,
                      boxShadow: `0 0 20px ${design.secondaryColor}50`
                    }}
                    className={`w-full sm:w-auto px-10 py-4 text-sm font-bold text-white flex items-center justify-center gap-2 hover:brightness-110 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer ${roundedClass}`}
                  >
                    <span {...editableProps('btn1Text')}>{sect.btn1Text}</span>
                    <Icons.ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={onOpenWhatsApp}
                    className={`w-full sm:w-auto px-8 py-4 text-xs font-semibold text-gray-200 bg-white/5 hover:bg-white/10 hover:text-white border border-brand-primary/45 flex items-center justify-center gap-2 transition-all cursor-pointer ${roundedClass}`}
                  >
                    Contact on WhatsApp
                    <Icons.MessageSquare className="w-4 h-4 text-emerald-400" />
                  </button>
                </div>
              </div>

              {/* Brand Footer */}
              <div className="pt-16 pb-6 border-t border-brand-primary/10 mt-20 flex flex-col md:flex-row justify-between items-center gap-6 text-center">
                <span className="text-xs text-gray-400">
                </span>

                <div className="flex gap-4">
                  <button
                    onClick={onOpenInstagram}
                    className="p-2 rounded bg-brand-primary/20 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    title="Instagram"
                  >
                    <Icons.Instagram className="w-4 h-4" />
                  </button>
                  <button
                    onClick={onOpenTiktok}
                    className="p-2 rounded bg-brand-primary/20 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    title="TikTok"
                  >
                    <TiktokIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={onOpenWhatsApp}
                    className="p-2 rounded bg-brand-primary/20 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    title="WhatsApp"
                  >
                    <Icons.MessageSquare className="w-4 h-4 text-emerald-400" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={onAdminClick}
                    className="text-[10px] text-gray-500 hover:text-brand-accent transition-colors font-mono uppercase tracking-wider font-bold cursor-pointer"
                  >
                    admin
                  </button>
                </div>
              </div>
            </section>
          );
        }

        return null;
      })}
    </div>
  );
};
