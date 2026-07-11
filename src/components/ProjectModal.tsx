import React from 'react';
import { ProjectData, DesignSettings } from '../types';
import { X, Trophy, Tag, Sparkles, Play, Globe } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectModalProps {
  project: ProjectData;
  design: DesignSettings;
  onClose: () => void;
}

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

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, design, onClose }) => {
  const roundedClass = 
    design.borderRadius === 'none' ? 'rounded-none' :
    design.borderRadius === 'sm' ? 'rounded-sm' :
    design.borderRadius === 'md' ? 'rounded-md' :
    design.borderRadius === 'lg' ? 'rounded-lg' :
    design.borderRadius === 'xl' ? 'rounded-xl' :
    design.borderRadius === '2xl' ? 'rounded-2xl' : 'rounded-3xl';

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto bg-black/95 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.7 }}
        transition={{ type: 'spring', damping: 22, stiffness: 200 }}
        className={`relative w-full max-w-4xl bg-[#0e041d]/95 border border-brand-primary/45 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col ${roundedClass}`}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between p-5 border-b border-brand-primary/20 bg-[#0B0116]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-md bg-brand-secondary/20 text-brand-accent">
              <Sparkles className="w-4 h-4 text-brand-secondary" />
            </span>
            <span className="text-xs font-semibold tracking-wider uppercase text-brand-accent/80 font-mono">
              {project.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-brand-primary/40 hover:bg-brand-secondary/40 text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-6 no-scrollbar flex-1">
          {/* Main Visual Display (Video or Cover Image) */}
          <div className="relative w-full bg-black/40 overflow-hidden rounded-xl border border-brand-primary/30 flex items-center justify-center p-1 min-h-[220px]">
            {project.videoUrl ? (
              <div className={`w-full flex items-center justify-center ${
                project.videoUrl.includes('/shorts/') || project.videoUrl.includes('instagram.com/reel/') || project.videoUrl.includes('tiktok.com')
                  ? 'max-w-[340px] aspect-[9/16]'
                  : project.videoUrl.includes('youtube.com') || project.videoUrl.includes('youtu.be') || project.videoUrl.includes('vimeo.com') || project.videoUrl.includes('drive.google.com') || project.videoUrl.includes('instagram.com')
                    ? 'w-full aspect-video'
                    : 'w-full'
              }`}>
                {renderVideoPlayer(project.videoUrl, project.coverImage, project.title)}
              </div>
            ) : (
              <img
                src={project.coverImage}
                alt={project.title}
                className="max-w-full max-h-[60vh] object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            )}
          </div>

          {/* Title & Visit Button row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            {project.title && !['تصميم احترافي', 'فيديو إبداعي', 'مشروع تفاعلي', 'Professional Design', 'Creative Video', 'Interactive Project'].some(g => project.title.includes(g)) && (
              <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight text-left w-full sm:w-auto">
                {project.title}
              </h2>
            )}

            {project.linkUrl && (
              <a
                href={project.linkUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-brand-secondary hover:bg-brand-secondary/80 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_4px_12px_rgba(123,44,245,0.3)] hover:scale-105"
              >
                <Globe className="w-4 h-4" /> Visit Live Site
              </a>
            )}
          </div>

          {/* Additional Images / Screenshots Gallery */}
          {project.images && project.images.length > 1 && (
            <div className="space-y-4 pt-6 border-t border-brand-primary/15">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-secondary font-mono text-left">
                Project Gallery
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {project.images.map((imgUrl, idx) => (
                  <div key={idx} className="relative rounded-xl border border-brand-primary/20 overflow-hidden bg-black/40 group flex items-center justify-center p-1 min-h-[150px]">
                    <img
                      src={imgUrl}
                      alt={`Screenshot ${idx + 1}`}
                      className="max-w-full h-auto max-h-[50vh] object-contain block rounded-lg transition-transform duration-500 group-hover:scale-[1.01]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
