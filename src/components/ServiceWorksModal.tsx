import React, { useState } from 'react';
import { ServiceData, ProjectData, DesignSettings } from '../types';
import { X, Play, ArrowUpRight, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Video Player Helper to support both native files and iframe-based videos (YouTube, Vimeo, Google Drive, Instagram, TikTok)
const renderVideoPlayer = (videoUrl: string, poster?: string, title?: string) => {
  const isYoutube = videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be');
  const isVimeo = videoUrl.includes('vimeo.com');
  const isDrive = videoUrl.includes('drive.google.com');
  const isInstagram = videoUrl.includes('instagram.com/reel/') || videoUrl.includes('instagram.com/p/');

  if (isYoutube) {
    let embedUrl = videoUrl;
    if (videoUrl.includes('/shorts/')) {
      const id = videoUrl.split('/shorts/')[1].split('?')[0];
      embedUrl = `https://www.youtube.com/embed/${id}`;
    } else if (videoUrl.includes('watch?v=')) {
      embedUrl = videoUrl.replace('watch?v=', 'embed/').split('&')[0];
    } else if (videoUrl.includes('youtu.be/')) {
      const id = videoUrl.split('youtu.be/')[1].split('?')[0];
      embedUrl = `https://www.youtube.com/embed/${id}`;
    } else if (videoUrl.includes('embed/')) {
      embedUrl = videoUrl.split('?')[0];
    }
    return (
      <iframe
        src={`${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=1&mute=0`}
        className="w-full h-full border-0"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        title={title || "Video"}
      />
    );
  }

  if (isVimeo) {
    let id = '';
    const matches = videoUrl.match(/vimeo\.com\/(\d+)/);
    if (matches) id = matches[1];
    const embedUrl = `https://player.vimeo.com/video/${id}?autoplay=1`;
    return (
      <iframe
        src={embedUrl}
        className="w-full h-full border-0"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        title={title || "Video"}
      />
    );
  }

  if (isDrive) {
    let embedUrl = videoUrl;
    let driveId = '';
    const fileDMatch = videoUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const idParamMatch = videoUrl.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    
    if (fileDMatch) {
      driveId = fileDMatch[1];
    } else if (idParamMatch) {
      driveId = idParamMatch[1];
    }
    
    if (driveId) {
      embedUrl = `https://drive.google.com/file/d/${driveId}/preview`;
    } else if (videoUrl.includes('/view')) {
      embedUrl = videoUrl.replace('/view', '/preview');
    } else if (!videoUrl.includes('/preview')) {
      embedUrl = videoUrl + (videoUrl.endsWith('/') ? '' : '/') + 'preview';
    }
    return (
      <iframe
        src={embedUrl}
        className="w-full h-full border-0"
        allow="autoplay"
        allowFullScreen
        title={title || "Video"}
      />
    );
  }

  if (isInstagram) {
    let embedUrl = videoUrl;
    const match = videoUrl.match(/\/(reel|p)\/([a-zA-Z0-9_-]+)/);
    if (match) {
      const type = match[1];
      const id = match[2];
      embedUrl = `https://www.instagram.com/${type}/${id}/embed`;
    }
    return (
      <iframe
        src={embedUrl}
        className="w-full h-full border-0"
        allowFullScreen
        title={title || "Instagram Video"}
      />
    );
  }

  return (
    <video
      src={videoUrl}
      poster={poster}
      controls
      autoPlay
      playsInline
      className="max-w-full max-h-[75vh] object-contain rounded-xl"
    />
  );
};

interface ServiceWorksModalProps {
  service: ServiceData;
  projects: ProjectData[];
  design: DesignSettings;
  onProjectClick: (project: ProjectData) => void;
  onClose: () => void;
}

export const ServiceWorksModal: React.FC<ServiceWorksModalProps> = ({
  service,
  projects,
  design,
  onProjectClick,
  onClose,
}) => {
  const [activeWorkItem, setActiveWorkItem] = useState<{
    id: string;
    url: string;
    type: 'image' | 'video';
    videoUrl?: string;
    linkUrl?: string;
    projectTitle?: string;
  } | null>(null);

  const roundedClass = 
    design.borderRadius === 'none' ? 'rounded-none' :
    design.borderRadius === 'sm' ? 'rounded-sm' :
    design.borderRadius === 'md' ? 'rounded-md' :
    design.borderRadius === 'lg' ? 'rounded-lg' :
    design.borderRadius === 'xl' ? 'rounded-xl' :
    design.borderRadius === '2xl' ? 'rounded-2xl' : 'rounded-3xl';

  const glassBgClass = 
    design.glassmorphismForce === 'low' ? 'bg-black/20 backdrop-blur-sm' :
    design.glassmorphismForce === 'high' ? 'bg-[#15072B]/85 backdrop-blur-2xl border border-brand-primary/40' :
    'bg-[#110524]/65 backdrop-blur-md border border-brand-primary/20';

  // Flatten all projects into individual high-quality work items (images & videos)
  const workItems: {
    id: string;
    url: string;
    type: 'image' | 'video';
    videoUrl?: string;
    linkUrl?: string;
    projectTitle?: string;
  }[] = [];

  projects.forEach((proj) => {
    // 1. Add the main cover image or video
    if (proj.videoUrl) {
      workItems.push({
        id: `${proj.id}-video`,
        url: proj.coverImage,
        type: 'video',
        videoUrl: proj.videoUrl,
        linkUrl: proj.linkUrl,
        projectTitle: proj.title,
      });
    } else {
      workItems.push({
        id: `${proj.id}-cover`,
        url: proj.coverImage,
        type: 'image',
        linkUrl: proj.linkUrl,
        projectTitle: proj.title,
      });
    }

    // 2. Add all additional screenshot gallery images directly to show them instantly
    if (proj.images && proj.images.length > 0) {
      proj.images.forEach((imgUrl, idx) => {
        if (imgUrl !== proj.coverImage) {
          workItems.push({
            id: `${proj.id}-img-${idx}`,
            url: imgUrl,
            type: 'image',
            linkUrl: proj.linkUrl,
            projectTitle: proj.title,
          });
        }
      });
    }
  });

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#040108]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-6 text-left">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className={`relative w-full max-w-5xl bg-[#120624]/95 border border-brand-primary/40 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col ${roundedClass}`}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-5 border-b border-brand-primary/20 bg-[#0B0116]/80 backdrop-blur-md z-10">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 rounded-md bg-brand-secondary/20 text-brand-accent">
                <Sparkles className="w-4 h-4 text-brand-secondary" />
              </span>
              <div>
                <span className="text-[10px] font-semibold tracking-wider uppercase text-brand-secondary font-mono">
                  Service Portfolio
                </span>
                <h2 className="text-base font-bold text-white font-display">
                  {service.title}
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-brand-primary/40 hover:bg-brand-secondary/40 text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto p-4 md:p-8 no-scrollbar flex-1 space-y-6">
            {workItems.length === 0 ? (
              <div className="p-12 text-center rounded-xl border border-dashed border-brand-primary/25 bg-[#0A0214]/60 flex flex-col items-center gap-3">
                <AlertCircle className="w-10 h-10 text-brand-secondary/70 animate-pulse" />
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-white">No items found</h4>
                  <p className="text-xs text-gray-400 max-w-md">
                    We are currently updating this portfolio showcase. New premium assets are added regularly. Check back soon or request a custom sample!
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:gap-6 items-start">
                {workItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setActiveWorkItem(item)}
                    className={`${glassBgClass} ${roundedClass} overflow-hidden group border border-brand-primary/15 hover:border-brand-secondary/40 transition-all duration-300 shadow-xl cursor-pointer relative h-auto flex flex-col justify-center items-center bg-black/20`}
                  >
                    <img
                      src={item.url}
                      alt={item.projectTitle || "Work Preview"}
                      className="w-full h-auto object-contain block transition-transform duration-700 group-hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                    />
                    
                    {item.type === 'video' ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                        <div className="p-3.5 rounded-full bg-brand-secondary/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-5 h-5 fill-white ml-0.5" />
                        </div>
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <span className="text-xs text-white font-medium bg-black/60 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1">
                          Zoom In <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Premium Lightbox Zoom-In Modal */}
      <AnimatePresence>
        {activeWorkItem && (
          <div className="fixed inset-0 z-[150] bg-black/95 flex flex-col items-center justify-center p-4">
            {/* Close trigger overlay */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActiveWorkItem(null)} />
            
            {/* Close button */}
            <button 
              onClick={() => setActiveWorkItem(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-[160] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Scale-up container */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative max-w-5xl max-h-[80vh] w-full h-full flex items-center justify-center z-10"
            >
              {activeWorkItem.type === 'video' && activeWorkItem.videoUrl ? (
                <div className={`rounded-xl overflow-hidden border border-brand-primary/30 shadow-2xl bg-black flex items-center justify-center p-0.5 ${
                  activeWorkItem.videoUrl.includes('/shorts/') || activeWorkItem.videoUrl.includes('instagram.com/reel/') || activeWorkItem.videoUrl.includes('tiktok.com')
                    ? 'w-full max-w-[340px] aspect-[9/16]'
                    : activeWorkItem.videoUrl.includes('youtube.com') || activeWorkItem.videoUrl.includes('youtu.be') || activeWorkItem.videoUrl.includes('vimeo.com') || activeWorkItem.videoUrl.includes('drive.google.com') || activeWorkItem.videoUrl.includes('instagram.com')
                      ? 'w-full max-w-5xl aspect-video'
                      : 'max-w-full max-h-[75vh]'
                }`}>
                  {renderVideoPlayer(activeWorkItem.videoUrl, activeWorkItem.url, activeWorkItem.projectTitle)}
                </div>
              ) : (
                <img
                  src={activeWorkItem.url}
                  alt={activeWorkItem.projectTitle || "Work Preview"}
                  className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-brand-primary/20"
                  referrerPolicy="no-referrer"
                />
              )}
            </motion.div>

            {/* Bottom info / actions */}
            {activeWorkItem.linkUrl && (
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                className="mt-6 z-10 flex flex-col items-center gap-2"
              >
                <a
                  href={activeWorkItem.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold text-sm rounded-lg flex items-center gap-2 shadow-lg hover:shadow-brand-secondary/30 transition-all duration-300"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
