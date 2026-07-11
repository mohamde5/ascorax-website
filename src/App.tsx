import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Logo } from './components/Logo';
import { SectionRenderer } from './components/SectionRenderer';
import { ProjectModal } from './components/ProjectModal';
import { VideoModal } from './components/VideoModal';
import { ServiceWorksModal } from './components/ServiceWorksModal';
import { VisualSidebar } from './components/VisualSidebar';
import { CmsDashboard } from './components/CmsDashboard';
import { Ambient3DBackground } from './components/Ambient3DBackground';
import { defaultData } from './data/defaultData';
import { CmsState, ProjectData, VideoAsset, ServiceData } from './types';
import { Sparkles, Edit2, Layout, Database, Check, Play, UserCheck, AlertCircle, RefreshCw, Eye, Power, Lock, X } from 'lucide-react';
import { createBackup } from './utils/backupService';

export default function App() {
  // 1. Core State
  const [cmsState, setCmsState] = useState<CmsState>(() => {
    const saved = localStorage.getItem('ascorax_cms_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.sections) {
          parsed.sections = parsed.sections.map((sect: any) => {
            if (sect.id === 'section-images' || sect.id === 'section-testimonials' || sect.id === 'section-faq') {
              return { ...sect, isVisible: false };
            }
            if (sect.type === 'hero') {
              return { ...sect, btn2Link: '#section-portfolio' };
            }
            return sect;
          });
        }
        if (parsed.services && !parsed.services.some((s: any) => s.id === 'srv-8')) {
          parsed.services.push({
            id: 'srv-8',
            title: 'AI UGC Videos',
            description: 'Authentic creator-style commercials crafted to build trust, spark engagement, and turn attention into measurable business growth.',
            icon: 'Video',
            price: '',
            isVisible: true,
            order: 8
          });
        }
        if (parsed.instagramClicks === undefined) {
          parsed.instagramClicks = 0;
        }
        if (parsed.whatsappClicks === undefined) {
          parsed.whatsappClicks = 0;
        }
        return parsed;
      } catch (e) {
        console.error("Failed to parse saved CMS data:", e);
      }
    }
    return defaultData;
  });

  // Sync state to local storage for persistent Wix-like storage with automatic quota safety
  useEffect(() => {
    try {
      localStorage.setItem('ascorax_cms_data', JSON.stringify(cmsState));
    } catch (e) {
      console.warn("Storage quota exceeded, attempt saving lightweight state to prevent crash.", e);
      try {
        const cleanState = JSON.parse(JSON.stringify(cmsState)) as CmsState;
        
        // Let's filter out very large base64 strings to keep under 5MB quota
        if (cleanState.projects) {
          cleanState.projects = cleanState.projects.map(p => {
            const cleanProj = { ...p };
            if (cleanProj.coverImage && cleanProj.coverImage.startsWith('data:') && cleanProj.coverImage.length > 150000) {
              // Replace huge base64 with a default abstract asset URL
              cleanProj.coverImage = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
            }
            if (cleanProj.videoUrl && cleanProj.videoUrl.startsWith('data:')) {
              // Videos can be huge, let's remove huge base64 video data URL and use a standard high-quality royalty-free video URL as fallback
              cleanProj.videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-32115-large.mp4";
            }
            if (cleanProj.images) {
              cleanProj.images = cleanProj.images.map(img => {
                if (img.startsWith('data:') && img.length > 150000) {
                  return "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
                }
                return img;
              });
            }
            return cleanProj;
          });
        }

        if (cleanState.videos) {
          cleanState.videos = cleanState.videos.map(v => {
            const cleanVideo = { ...v };
            if (cleanVideo.videoUrl && cleanVideo.videoUrl.startsWith('data:')) {
              cleanVideo.videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-32115-large.mp4";
            }
            if (cleanVideo.coverImage && cleanVideo.coverImage.startsWith('data:') && cleanVideo.coverImage.length > 150000) {
              cleanVideo.coverImage = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
            }
            return cleanVideo;
          });
        }

        if (cleanState.images) {
          cleanState.images = cleanState.images.map(img => {
            const cleanImg = { ...img };
            if (cleanImg.imageUrl && cleanImg.imageUrl.startsWith('data:') && cleanImg.imageUrl.length > 150000) {
              cleanImg.imageUrl = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
            }
            return cleanImg;
          });
        }

        localStorage.setItem('ascorax_cms_data', JSON.stringify(cleanState));
      } catch (innerError) {
        console.error("Critical storage write failure, running purely in-memory.", innerError);
      }
    }
  }, [cmsState]);

  // Debounced Automatic Backup of CMS state to backup history on any content changes
  useEffect(() => {
    const backupHandler = setTimeout(() => {
      createBackup(cmsState, 'auto');
    }, 5000); // 5 seconds debounce to avoid duplicate writes on rapid keystrokes

    return () => {
      clearTimeout(backupHandler);
    };
  }, [cmsState]);

  // 2. Routing & Admin Mode
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('ascorax_admin_session') === 'active';
  });

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Password-only Admin login modal
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminPasswordError, setAdminPasswordError] = useState('');
  const [isAdminDashboardView, setIsAdminDashboardView] = useState(() => {
    return localStorage.getItem('ascorax_admin_session') === 'active';
  });

  // 3. Modals & Visual Editor State
  const [activeSection, setActiveSection] = useState('section-hero');
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoAsset | null>(null);
  const [selectedServiceForWorks, setSelectedServiceForWorks] = useState<ServiceData | null>(null);
  const [selectedEditable, setSelectedEditable] = useState<{ type: string; id: string; field?: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [previewFrameMode, setPreviewFrameMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isVisualEditingEnabled, setIsVisualEditingEnabled] = useState(false);

  // Quick message submission form state (to test message capturing)
  const [quickMessageName, setQuickMessageName] = useState('');
  const [quickMessageEmail, setQuickMessageEmail] = useState('');
  const [quickMessageBody, setQuickMessageBody] = useState('');
  const [quickMessageSuccess, setQuickMessageSuccess] = useState(false);

  // Monitor URL path changes for single-screen SPA routing
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    // Monkey patch pushState to detect internal routing
    const originalPushState = window.history.pushState;
    window.history.pushState = function (...args) {
      const result = originalPushState.apply(this, args);
      handleLocationChange();
      return result;
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Update dynamic CSS variables based on Design settings
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-brand-primary', cmsState.designSettings.primaryColor);
    root.style.setProperty('--color-brand-secondary', cmsState.designSettings.secondaryColor);
    root.style.setProperty('--color-brand-accent', cmsState.designSettings.accentColor);
    root.style.setProperty('--font-sans', 
      cmsState.designSettings.fontFamily === 'display' ? 'Space Grotesk' :
      cmsState.designSettings.fontFamily === 'mono' ? 'Fira Code' : 'Plus Jakarta Sans'
    );
  }, [cmsState.designSettings]);

  // Handle visual update state
  const handleUpdateCmsState = (newState: Partial<CmsState>) => {
    setCmsState(prev => ({ ...prev, ...newState }));
  };

  // Navigations scrolls
  const handleNavigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (currentPath !== '/') {
      window.history.pushState({}, '', '/');
    }
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Click CTA to open Instagram DM
  const handleOpenInstagram = () => {
    setCmsState(prev => ({
      ...prev,
      instagramClicks: (prev.instagramClicks || 0) + 1
    }));
    window.open(cmsState.websiteSettings.instagramUrl, '_blank', 'noreferrer');
  };

  // Click CTA to open WhatsApp
  const handleOpenWhatsApp = () => {
    setCmsState(prev => ({
      ...prev,
      whatsappClicks: (prev.whatsappClicks || 0) + 1
    }));
    window.open(cmsState.websiteSettings.whatsappUrl, '_blank', 'noreferrer');
  };

  // Click CTA to open TikTok
  const handleOpenTiktok = () => {
    setCmsState(prev => ({
      ...prev,
      tiktokClicks: (prev.tiktokClicks || 0) + 1
    }));
    window.open(cmsState.websiteSettings.tiktokUrl || 'https://tiktok.com', '_blank', 'noreferrer');
  };

  // Login handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail === 'admin@ascorax.com' && loginPassword === 'ascorax_luxury') {
      setIsLoggedIn(true);
      setIsAdminDashboardView(true);
      localStorage.setItem('ascorax_admin_session', 'active');
      setLoginError('');
    } else {
      setLoginError('Incorrect email or password. Please verify the credentials provided below.');
    }
  };

  // Password-only Admin login handler
  const handlePasswordOnlyLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasswordInput === 'simo77simo..') {
      setIsLoggedIn(true);
      setIsAdminDashboardView(true);
      localStorage.setItem('ascorax_admin_session', 'active');
      setAdminPasswordInput('');
      setAdminPasswordError('');
      setShowAdminLoginModal(false);
    } else {
      setAdminPasswordError('Incorrect password. Please try again.');
    }
  };

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdminDashboardView(false);
    localStorage.removeItem('ascorax_admin_session');
    setSelectedEditable(null);
    setSidebarOpen(false);
  };

  // Trigger elements edit sidebar
  const handleTriggerEdit = (type: string, id: string, field?: string) => {
    if (!isLoggedIn || !isVisualEditingEnabled) return;
    setSelectedEditable({ type, id, field });
    setSidebarOpen(true);
  };

  // Click on a service card to open its project/video directly
  const handleServiceClick = (service: ServiceData) => {
    setSelectedServiceForWorks(service);
  };

  // Submission of quick inquiry (adds to CMS messages)
  const handleQuickMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickMessageName || !quickMessageEmail || !quickMessageBody) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      name: quickMessageName,
      email: quickMessageEmail,
      message: quickMessageBody,
      timestamp: new Date().toISOString(),
      isRead: false
    };

    setCmsState(prev => ({
      ...prev,
      messages: [newMsg, ...prev.messages]
    }));

    setQuickMessageName('');
    setQuickMessageEmail('');
    setQuickMessageBody('');
    setQuickMessageSuccess(true);
    setTimeout(() => setQuickMessageSuccess(false), 5000);
  };

  // Change route helper
  const navigateToRoute = (path: string) => {
    window.history.pushState({}, '', path);
  };

  // -------------------------------------------------------------
  // RENDERING: CMS ADMIN DASHBOARD OR LOGIN
  // -------------------------------------------------------------
  if (currentPath === '/simo' || isAdminDashboardView) {
    if (!isLoggedIn) {
      return (
        <div className="min-h-screen bg-[#070110] text-gray-100 flex flex-col items-center justify-center p-6 relative">
          
          {/* Neon background decorations */}
          <div className="absolute w-[400px] h-[400px] rounded-full bg-brand-secondary/15 filter blur-[150px] top-1/4 left-1/4 animate-neon-pulse" />
          <div className="absolute w-[300px] h-[300px] rounded-full bg-brand-primary/20 filter blur-[120px] bottom-1/4 right-1/4 animate-neon-pulse" />

          {/* Logo Title */}
          <div className="flex flex-col items-center gap-4 mb-8 text-center select-none z-10 font-display">
            <Logo size={80} glow={true} logoUrl={cmsState.websiteSettings.logoUrl} />
            <h1 className="text-3xl font-bold text-white tracking-wider flex items-center gap-2">
              Ascorax Digital Agency
              <span className="w-2 h-2 rounded-full bg-brand-secondary inline-block animate-pulse" />
            </h1>
            <p className="text-gray-400 text-xs uppercase tracking-widest font-mono">
              Website CMS & Visual Builder Portal
            </p>
          </div>

          {/* Login Card */}
          <div className="w-full max-w-md bg-[#0F031A]/90 backdrop-blur-xl border border-brand-primary/40 rounded-2xl p-8 shadow-2xl space-y-6 text-left z-10">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-brand-secondary" />
              Admin Portal Login
            </h2>
            <p className="text-xs text-gray-400">
              Enter the admin email and password to access the visual builder and management dashboard.
            </p>

            {loginError && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-xs text-red-400">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="admin@ascorax.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-[#1A0A2D]/50 border border-brand-primary/30 rounded-xl px-4 py-3 text-white font-mono focus:outline-none focus:border-brand-secondary transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-[#1A0A2D]/50 border border-brand-primary/30 rounded-xl px-4 py-3 text-white font-mono focus:outline-none focus:border-brand-secondary transition-colors"
                />
              </div>

              <button
                type="submit"
                style={{ backgroundColor: cmsState.designSettings.secondaryColor }}
                className="w-full py-3.5 bg-brand-secondary hover:brightness-110 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-brand-secondary/25"
              >
                Access Dashboard <UserCheck className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Setup Help Note (Excellent Usability) */}
          <div className="mt-8 w-full max-w-md bg-[#120623]/80 border border-brand-primary/20 rounded-xl p-5 text-left z-10 font-mono text-[11px] text-gray-400">
            <h4 className="text-xs font-bold text-brand-accent flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-secondary" /> Developer Access Credentials
            </h4>
            <div className="mt-3 space-y-2">
              <p>For testing or direct login, please use the following credentials:</p>
              <div className="bg-black/30 p-2.5 rounded border border-brand-primary/10 space-y-1">
                <div>Email: <span className="text-white select-all">admin@ascorax.com</span></div>
                <div>Pass: <span className="text-white select-all">ascorax_luxury</span></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Render Admin dashboard
    return (
      <CmsDashboard
        state={cmsState}
        onUpdateState={handleUpdateCmsState}
        onLogout={handleLogout}
        previewMode={previewFrameMode}
        setPreviewMode={setPreviewFrameMode}
      />
    );
  }

  // -------------------------------------------------------------
  // RENDERING: PUBLIC SITE / DESIGN PREVIEW
  // -------------------------------------------------------------
  const renderPreviewFrameWrapper = (content: React.ReactNode) => {
    if (previewFrameMode === 'mobile') {
      return (
        <div className="min-h-screen bg-[#070110] flex items-center justify-center py-10 px-4">
          <div className="w-[375px] h-[812px] bg-[#0B0116] border-8 border-gray-800 rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-5 bg-gray-800 rounded-b-2xl z-50 flex items-center justify-center">
              <div className="w-12 h-1 bg-black rounded-full" />
            </div>
            {/* Inner Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar pt-6">
              {content}
            </div>
          </div>
        </div>
      );
    }

    if (previewFrameMode === 'tablet') {
      return (
        <div className="min-h-screen bg-[#070110] flex items-center justify-center py-10 px-4">
          <div className="w-[768px] h-[1024px] bg-[#0B0116] border-12 border-gray-800 rounded-[30px] shadow-2xl relative overflow-hidden flex flex-col">
            {/* Inner Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
              {content}
            </div>
          </div>
        </div>
      );
    }

    return content;
  };

  return (
    <div className="min-h-screen bg-[#0B0116] text-[#F3E8FF] relative selection:bg-brand-secondary selection:text-white overflow-hidden">
      
      {/* 3D Immersive Parallax & Glass Particles Layer */}
      <Ambient3DBackground />
      
      {/* 1. Admin Sticky Floating Control bar if session is active */}
      {isLoggedIn && (
        <div className="fixed top-0 left-0 right-0 z-[100] bg-brand-primary/95 border-b border-brand-secondary/40 px-6 py-2.5 flex flex-col sm:flex-row justify-between items-center gap-3 backdrop-blur shadow-lg text-left">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="text-xs font-semibold text-white font-sans">
              Admin Session Active • Full customization and visual editing enabled
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateToRoute('/simo')}
              className="px-3.5 py-1.5 bg-brand-secondary/80 hover:bg-brand-secondary text-white text-[11px] font-bold rounded-lg transition-colors cursor-pointer font-sans"
            >
              Open Dashboard
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-white/5 hover:bg-red-500/10 hover:text-red-400 text-gray-400 text-[11px] rounded-lg transition-colors cursor-pointer font-sans"
            >
              Log out
            </button>
          </div>
        </div>
      )}

      {/* Main layout contents */}
      {renderPreviewFrameWrapper(
        <div className={isLoggedIn ? 'pt-12' : ''}>
          {/* Header Navbar */}
          <Navbar
            settings={cmsState.websiteSettings}
            design={cmsState.designSettings}
            onNavigate={handleNavigateToSection}
            activeSection={activeSection}
            onOpenInstagram={handleOpenInstagram}
            onTriggerEdit={handleTriggerEdit}
            isEditorActive={isLoggedIn && isVisualEditingEnabled}
          />

          {/* Interactive Sections rendering */}
          <div className="relative">
            <SectionRenderer
              sections={cmsState.sections}
              services={cmsState.services}
              projects={cmsState.projects}
              videos={cmsState.videos}
              images={cmsState.images}
              testimonials={cmsState.testimonials}
              faqs={cmsState.faqs}
              settings={cmsState.websiteSettings}
              design={cmsState.designSettings}
              onProjectClick={setSelectedProject}
              onVideoClick={setSelectedVideo}
              onServiceClick={handleServiceClick}
              onOpenInstagram={handleOpenInstagram}
              onOpenWhatsApp={handleOpenWhatsApp}
              onOpenTiktok={handleOpenTiktok}
              onTriggerEdit={handleTriggerEdit}
              isEditorActive={isLoggedIn && isVisualEditingEnabled}
              onAdminClick={() => setShowAdminLoginModal(true)}
            />

            {/* Sub-block: Live Interactive Inquiry submission wrapper */}
            <div className="max-w-2xl mx-auto px-6 pb-20 text-left">
              <div className="p-6 md:p-8 bg-brand-primary/20 rounded-2xl border border-brand-primary/30 space-y-6">
                <div>
                  <h3 className="text-xl font-display font-bold text-white">Send a Quick Inquiry</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Send us your project requirements and the Ascorax team will get back to you within a few hours. Messages appear directly in our admin dashboard.
                  </p>
                </div>

                {quickMessageSuccess ? (
                  <div className="p-4 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center gap-2 text-xs font-semibold">
                    <Check className="w-4 h-4 shrink-0" /> Your message has been sent successfully! Thank you for choosing Ascorax.
                  </div>
                ) : (
                  <form onSubmit={handleQuickMessageSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs text-gray-300 font-medium">Your Name</label>
                        <input
                          type="text"
                          required
                          value={quickMessageName}
                          onChange={(e) => setQuickMessageName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full bg-[#1A0A2D]/40 border border-[#492C72]/40 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-secondary"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs text-gray-300 font-medium">Email Address</label>
                        <input
                          type="email"
                          required
                          value={quickMessageEmail}
                          onChange={(e) => setQuickMessageEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full bg-[#1A0A2D]/40 border border-[#492C72]/40 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-secondary text-left font-mono"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs text-gray-300 font-medium">Project Details or Desired Service</label>
                      <textarea
                        required
                        value={quickMessageBody}
                        onChange={(e) => setQuickMessageBody(e.target.value)}
                        placeholder="Briefly explain what you would like to design, build, or optimize..."
                        rows={3}
                        className="w-full bg-[#1A0A2D]/40 border border-[#492C72]/40 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-secondary resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      style={{ backgroundColor: cmsState.designSettings.secondaryColor }}
                      className="w-full py-3 bg-brand-secondary text-white text-xs font-bold rounded-xl hover:brightness-110 active:scale-98 transition-all cursor-pointer shadow-md"
                    >
                      Send Request Now
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Project View Modal overlay */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          design={cmsState.designSettings}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* 3. Cinematic Video Player Modal overlay */}
      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          design={cmsState.designSettings}
          onClose={() => setSelectedVideo(null)}
        />
      )}

      {/* 3.5 Service Works Modal overlay */}
      {selectedServiceForWorks && (
        <ServiceWorksModal
          service={selectedServiceForWorks}
          projects={cmsState.projects.filter(p => p.serviceId === selectedServiceForWorks.id)}
          design={cmsState.designSettings}
          onProjectClick={(proj) => {
            setSelectedProject(proj);
          }}
          onClose={() => setSelectedServiceForWorks(null)}
        />
      )}

      {/* 4. Visual customizer sidebar panel */}
      {sidebarOpen && selectedEditable && (
        <VisualSidebar
          state={cmsState}
          selected={selectedEditable}
          onClose={() => {
            setSidebarOpen(false);
            setSelectedEditable(null);
          }}
          onUpdateState={handleUpdateCmsState}
        />
      )}

      {/* 5. Password-only Admin Authentication Modal */}
      {showAdminLoginModal && (
        <div className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#0F031A] border border-brand-primary/45 rounded-2xl p-6 shadow-2xl relative space-y-4">
            <button
              onClick={() => {
                setShowAdminLoginModal(false);
                setAdminPasswordInput('');
                setAdminPasswordError('');
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center gap-2 text-center">
              <Logo size={48} glow={true} logoUrl={cmsState.websiteSettings.logoUrl} />
              <h3 className="text-lg font-display font-bold text-white mt-2">Admin Access</h3>
              <p className="text-xs text-gray-400">
                Please enter your password to access the CMS control panel.
              </p>
            </div>

            {adminPasswordError && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400 text-center">
                {adminPasswordError}
              </div>
            )}

            <form onSubmit={handlePasswordOnlyLogin} className="space-y-4">
              <div className="space-y-1.5">
                <input
                  type="password"
                  required
                  autoFocus
                  placeholder="Enter Password"
                  value={adminPasswordInput}
                  onChange={(e) => setAdminPasswordInput(e.target.value)}
                  className="w-full bg-[#1A0A2D]/50 border border-brand-primary/30 rounded-xl px-4 py-3 text-white text-center font-mono focus:outline-none focus:border-brand-secondary transition-colors"
                />
              </div>

              <button
                type="submit"
                style={{ backgroundColor: cmsState.designSettings.secondaryColor }}
                className="w-full py-3 bg-[#D4AF37] hover:brightness-110 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
              >
                Access Dashboard <UserCheck className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
