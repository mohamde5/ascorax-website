import React from 'react';
import { VideoAsset, DesignSettings } from '../types';
import { X, PlayCircle, Film } from 'lucide-react';
import { motion } from 'motion/react';

interface VideoModalProps {
  video: VideoAsset;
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

export const VideoModal: React.FC<VideoModalProps> = ({ video, design, onClose }) => {
  const roundedClass = 
    design.borderRadius === 'none' ? 'rounded-none' :
    design.borderRadius === 'sm' ? 'rounded-sm' :
    design.borderRadius === 'md' ? 'rounded-md' :
    design.borderRadius === 'lg' ? 'rounded-lg' :
    design.borderRadius === 'xl' ? 'rounded-xl' :
    design.borderRadius === '2xl' ? 'rounded-2xl' : 'rounded-3xl';

  const isVerticalVideo = video.videoUrl.includes('/shorts/') || video.videoUrl.includes('instagram.com/reel/') || video.videoUrl.includes('tiktok.com');

  return (
    <div className="fixed inset-0 z-50 bg-[#040108]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className={`relative w-full max-[#120624] border border-brand-primary/40 shadow-2xl overflow-hidden flex flex-col ${
          isVerticalVideo ? 'max-w-[360px]' : 'max-w-3xl'
        } ${roundedClass}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-brand-primary/20 bg-[#0B0116]/80 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-brand-secondary" />
            <span className="text-xs font-mono font-medium tracking-widest text-brand-accent/80 uppercase">
              {video.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-brand-primary/40 hover:bg-brand-secondary/40 text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Frame */}
        <div className={`relative bg-black flex items-center justify-center p-0.5 ${
          isVerticalVideo ? 'aspect-[9/16]' : 'aspect-video'
        } w-full`}>
          {renderVideoPlayer(video.videoUrl, video.coverImage, video.title)}
        </div>

        {/* Title */}
        <div className="p-5 bg-[#0F031C]/90 text-left border-t border-brand-primary/15">
          <h3 className="text-lg font-display font-semibold text-white">
            {video.title}
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Crafted by <span className="text-brand-secondary">Ascorax Growth</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
export default VideoModal;
