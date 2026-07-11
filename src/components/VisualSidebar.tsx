import React from 'react';
import { SectionData, ServiceData, ProjectData, VideoAsset, ImageAsset, TestimonialData, FaqData, WebsiteSettings, DesignSettings, CmsState } from '../types';
import { X, Save, Eye, EyeOff, LayoutGrid, ChevronUp, ChevronDown, Trash2, Sliders, Type, Palette, Database, Link, Upload, Grid } from 'lucide-react';
import { motion } from 'motion/react';

interface VisualSidebarProps {
  state: CmsState;
  selected: { type: string; id: string; field?: string } | null;
  onClose: () => void;
  onUpdateState: (newState: Partial<CmsState>) => void;
}

export const VisualSidebar: React.FC<VisualSidebarProps> = ({
  state,
  selected,
  onClose,
  onUpdateState,
}) => {
  if (!selected) return null;

  const { type, id } = selected;

  // Helpers to save items
  const handleUpdateSection = (updated: SectionData) => {
    const updatedSections = state.sections.map((s) => (s.id === updated.id ? updated : s));
    onUpdateState({ sections: updatedSections });
  };

  const handleUpdateService = (updated: ServiceData) => {
    const updatedServices = state.services.map((s) => (s.id === updated.id ? updated : s));
    onUpdateState({ services: updatedServices });
  };

  const handleUpdateProject = (updated: ProjectData) => {
    const updatedProjects = state.projects.map((p) => (p.id === updated.id ? updated : p));
    onUpdateState({ projects: updatedProjects });
  };

  const handleUpdateVideo = (updated: VideoAsset) => {
    const updatedVideos = state.videos.map((v) => (v.id === updated.id ? updated : v));
    onUpdateState({ videos: updatedVideos });
  };

  const handleUpdateImage = (updated: ImageAsset) => {
    const updatedImages = state.images.map((img) => (img.id === updated.id ? updated : img));
    onUpdateState({ images: updatedImages });
  };

  const handleUpdateTestimonial = (updated: TestimonialData) => {
    const updatedTestimonials = state.testimonials.map((t) => (t.id === updated.id ? updated : t));
    onUpdateState({ testimonials: updatedTestimonials });
  };

  const handleUpdateFaq = (updated: FaqData) => {
    const updatedFaqs = state.faqs.map((f) => (f.id === updated.id ? updated : f));
    onUpdateState({ faqs: updatedFaqs });
  };

  const handleUpdateSettings = (updated: WebsiteSettings) => {
    onUpdateState({ websiteSettings: updated });
  };

  const handleUpdateDesign = (updated: DesignSettings) => {
    onUpdateState({ designSettings: updated });
  };

  // Find targeted element
  const section = state.sections.find((s) => s.id === id);
  const service = state.services.find((s) => s.id === id);
  const project = state.projects.find((p) => p.id === id);
  const video = state.videos.find((v) => v.id === id);
  const image = state.images.find((i) => i.id === id);
  const testimonial = state.testimonials.find((t) => t.id === id);
  const faq = state.faqs.find((f) => f.id === id);

  return (
    <motion.div
      initial={{ x: 380, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 380, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed right-0 top-0 bottom-0 w-full max-w-[380px] bg-[#0E031A]/95 border-l border-brand-primary/30 shadow-2xl z-50 overflow-y-auto p-6 flex flex-col no-scrollbar backdrop-blur-md"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-brand-primary/20 mb-5">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-brand-secondary" />
          <h3 className="font-display font-bold text-white text-base">
            تعديل العناصر <span className="text-xs text-gray-400">Editor</span>
          </h3>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full bg-brand-primary/30 hover:bg-brand-secondary/40 text-gray-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Forms Area */}
      <div className="flex-1 space-y-6 text-right dir-rtl font-sans text-sm">
        {/* SECTION EDITOR */}
        {type === 'section' && section && (
          <div className="space-y-4">
            <div className="bg-[#190C2A]/70 p-3 rounded-lg border border-brand-primary/20 flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-brand-accent/80">Section: {section.type.toUpperCase()}</span>
              <button
                onClick={() => handleUpdateSection({ ...section, isVisible: !section.isVisible })}
                className="flex items-center gap-1.5 text-xs text-brand-accent hover:text-white cursor-pointer"
              >
                {section.isVisible ? (
                  <>
                    <Eye className="w-3.5 h-3.5 text-emerald-400" /> مظهر
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5 text-red-400" /> مخفي
                  </>
                )}
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">العنوان الرئيسي (Title)</label>
              <input
                type="text"
                value={section.title}
                onChange={(e) => handleUpdateSection({ ...section, title: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-secondary transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">العنوان الفرعي (Subtitle)</label>
              <input
                type="text"
                value={section.subtitle}
                onChange={(e) => handleUpdateSection({ ...section, subtitle: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-secondary transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">الوصف (Description)</label>
              <textarea
                value={section.description}
                rows={4}
                onChange={(e) => handleUpdateSection({ ...section, description: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-secondary transition-colors resize-none leading-relaxed"
              />
            </div>

            {section.btn1Text !== undefined && (
              <div className="p-4 bg-[#140625] rounded-lg border border-brand-primary/20 space-y-3">
                <h4 className="text-xs font-semibold text-brand-accent flex items-center gap-1">
                  <Link className="w-3.5 h-3.5 text-brand-secondary" /> إعدادات الزر الرئيسي
                </h4>
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400">نص الزر</label>
                  <input
                    type="text"
                    value={section.btn1Text}
                    onChange={(e) => handleUpdateSection({ ...section, btn1Text: e.target.value })}
                    className="w-full bg-[#1F0A34]/50 border border-brand-primary/20 rounded px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400">رابط الزر (مثل Instagram DM)</label>
                  <input
                    type="text"
                    value={section.btn1Link}
                    onChange={(e) => handleUpdateSection({ ...section, btn1Link: e.target.value })}
                    className="w-full bg-[#1F0A34]/50 border border-brand-primary/20 rounded px-2.5 py-1.5 text-xs text-white text-left font-mono"
                  />
                </div>
              </div>
            )}

            {section.btn2Text !== undefined && (
              <div className="p-4 bg-[#140625] rounded-lg border border-brand-primary/20 space-y-3">
                <h4 className="text-xs font-semibold text-brand-accent flex items-center gap-1">
                  <Link className="w-3.5 h-3.5 text-brand-secondary" /> إعدادات الزر الفرعي
                </h4>
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400">نص الزر</label>
                  <input
                    type="text"
                    value={section.btn2Text}
                    onChange={(e) => handleUpdateSection({ ...section, btn2Text: e.target.value })}
                    className="w-full bg-[#1F0A34]/50 border border-brand-primary/20 rounded px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-400">رابط الزر</label>
                  <input
                    type="text"
                    value={section.btn2Link}
                    onChange={(e) => handleUpdateSection({ ...section, btn2Link: e.target.value })}
                    className="w-full bg-[#1F0A34]/50 border border-brand-primary/20 rounded px-2.5 py-1.5 text-xs text-white text-left font-mono"
                  />
                </div>
              </div>
            )}

            {/* Layout parameters */}
            <div className="space-y-3 p-4 bg-[#140625] rounded-lg border border-brand-primary/20">
              <h4 className="text-xs font-semibold text-brand-accent">مظهر وتخطيط القسم</h4>
              <div className="flex items-center justify-between">
                <label className="text-xs text-gray-400">إضاءة خلفية ناعمة (Background Glow)</label>
                <input
                  type="checkbox"
                  checked={section.style.backgroundGlow}
                  onChange={(e) => handleUpdateSection({
                    ...section,
                    style: { ...section.style, backgroundGlow: e.target.checked }
                  })}
                  className="rounded bg-[#1F0A34]/50 border-brand-primary text-brand-secondary focus:ring-brand-secondary h-4 w-4"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-gray-400">حركة الظهور (Animation)</label>
                <select
                  value={section.style.animationType}
                  onChange={(e) => handleUpdateSection({
                    ...section,
                    style: { ...section.style, animationType: e.target.value as any }
                  })}
                  className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded px-2.5 py-1.5 text-xs text-white"
                >
                  <option value="fade-in">Fade In</option>
                  <option value="slide-up">Slide Up</option>
                  <option value="scale-up">Scale Up</option>
                  <option value="none">بدون حركة</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* SERVICE EDITOR */}
        {type === 'service' && service && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-brand-accent/80">خدمة رقم: {service.id}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleUpdateService({ ...service, isVisible: !service.isVisible })}
                  className="p-1 text-gray-400 hover:text-white cursor-pointer"
                >
                  {service.isVisible ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-red-400" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">اسم الخدمة (Title)</label>
              <input
                type="text"
                value={service.title}
                onChange={(e) => handleUpdateService({ ...service, title: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">سعر الخدمة (اختياري)</label>
              <input
                type="text"
                value={service.price || ''}
                placeholder="مثال: $499/mo"
                onChange={(e) => handleUpdateService({ ...service, price: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">أيقونة الخدمة</label>
              <select
                value={service.icon}
                onChange={(e) => handleUpdateService({ ...service, icon: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              >
                <option value="Layers">Layers (تنسيق/تصميم)</option>
                <option value="Video">Video (فيديو/ريلز)</option>
                <option value="Layout">Layout (صفحات هبوط)</option>
                <option value="Camera">Camera (صور منتجات)</option>
                <option value="Compass">Compass (تصميم إعلاني)</option>
                <option value="Sparkles">Sparkles (سينمائي AI)</option>
                <option value="Tv">Tv (يوتيوب/مصغرات)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">شرح الخدمة (Description)</label>
              <textarea
                value={service.description}
                rows={4}
                onChange={(e) => handleUpdateService({ ...service, description: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white resize-none leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* PORTFOLIO PROJECT EDITOR */}
        {type === 'project' && project && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-brand-accent/80">مشروع: {project.id}</span>
              <button
                onClick={() => handleUpdateProject({ ...project, isVisible: !project.isVisible })}
                className="p-1 text-gray-400 hover:text-white cursor-pointer"
              >
                {project.isVisible ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-red-400" />}
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">عنوان المشروع</label>
              <input
                type="text"
                value={project.title}
                onChange={(e) => handleUpdateProject({ ...project, title: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">الفئة (Category)</label>
              <select
                value={project.category}
                onChange={(e) => handleUpdateProject({ ...project, category: e.target.value as any })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              >
                <option value="Social Media">Social Media</option>
                <option value="Videos">Videos</option>
                <option value="Landing Pages">Landing Pages</option>
                <option value="AI Ads">AI Ads</option>
                <option value="Product Images">Product Images</option>
                <option value="Thumbnails">Thumbnails</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">شرح المشروع بالكامل</label>
              <textarea
                value={project.description}
                rows={4}
                onChange={(e) => handleUpdateProject({ ...project, description: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">النتيجة المحققة للعميل (Result)</label>
              <input
                type="text"
                value={project.result}
                placeholder="مثال: زيادة 18% في المبيعات خلال أسبوعين"
                onChange={(e) => handleUpdateProject({ ...project, result: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">رابط صورة الغلاف (Cover Image URL)</label>
              <input
                type="text"
                value={project.coverImage}
                onChange={(e) => handleUpdateProject({ ...project, coverImage: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white text-left font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">رابط الفيديو (Video MP4 URL - اختياري)</label>
              <input
                type="text"
                value={project.videoUrl || ''}
                onChange={(e) => handleUpdateProject({ ...project, videoUrl: e.target.value || undefined })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white text-left font-mono"
              />
            </div>

            <div className="flex items-center justify-between p-2 bg-[#140625] rounded border border-brand-primary/25 mt-2">
              <label className="text-xs text-gray-400">مميز في الصفحة الرئيسية؟</label>
              <input
                type="checkbox"
                checked={project.isHeroFeatured}
                onChange={(e) => handleUpdateProject({ ...project, isHeroFeatured: e.target.checked })}
                className="rounded bg-[#1F0A34] border-brand-primary text-brand-secondary focus:ring-brand-secondary"
              />
            </div>
          </div>
        )}

        {/* WEBSITE SETTINGS EDITOR */}
        {type === 'settings' && (
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-brand-secondary uppercase tracking-widest flex items-center gap-1">
              <Database className="w-4 h-4" /> إعدادات الهوية والتواصل
            </h4>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">اسم الوكالة الرقمية</label>
              <input
                type="text"
                value={state.websiteSettings.brandName}
                onChange={(e) => handleUpdateSettings({ ...state.websiteSettings, brandName: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">رابط انستقرام (Start Project)</label>
              <input
                type="text"
                value={state.websiteSettings.instagramUrl}
                onChange={(e) => handleUpdateSettings({ ...state.websiteSettings, instagramUrl: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white text-left font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">رابط الواتساب (WhatsApp Link)</label>
              <input
                type="text"
                value={state.websiteSettings.whatsappUrl}
                placeholder="https://wa.me/966500000000"
                onChange={(e) => handleUpdateSettings({ ...state.websiteSettings, whatsappUrl: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white text-left font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">رابط تيك توك (TikTok Link)</label>
              <input
                type="text"
                value={state.websiteSettings.tiktokUrl || ''}
                placeholder="https://tiktok.com/@yourprofile"
                onChange={(e) => handleUpdateSettings({ ...state.websiteSettings, tiktokUrl: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white text-left font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">البريد الإلكتروني للوكالة</label>
              <input
                type="email"
                value={state.websiteSettings.email}
                onChange={(e) => handleUpdateSettings({ ...state.websiteSettings, email: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white text-left font-mono"
              />
            </div>

            <hr className="border-brand-primary/20" />

            <h4 className="text-xs font-semibold text-brand-secondary flex items-center gap-1">
              <Type className="w-4 h-4" /> محركات البحث (SEO Settings)
            </h4>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">عنوان محركات البحث (SEO Title)</label>
              <input
                type="text"
                value={state.websiteSettings.seoTitle}
                onChange={(e) => handleUpdateSettings({ ...state.websiteSettings, seoTitle: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">وصف محركات البحث (SEO Description)</label>
              <textarea
                value={state.websiteSettings.seoDescription}
                rows={3}
                onChange={(e) => handleUpdateSettings({ ...state.websiteSettings, seoDescription: e.target.value })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white resize-none"
              />
            </div>
          </div>
        )}

        {/* DESIGN SETTINGS EDITOR */}
        {type === 'design' && (
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-brand-secondary uppercase flex items-center gap-1">
              <Palette className="w-4 h-4" /> لوحة الألوان والتحكم البصري
            </h4>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">اللون الأساسي للعلامة (Primary)</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={state.designSettings.primaryColor}
                  onChange={(e) => handleUpdateDesign({ ...state.designSettings, primaryColor: e.target.value })}
                  className="w-10 h-10 border border-brand-primary/30 rounded bg-transparent"
                />
                <input
                  type="text"
                  value={state.designSettings.primaryColor}
                  onChange={(e) => handleUpdateDesign({ ...state.designSettings, primaryColor: e.target.value })}
                  className="flex-1 bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 text-white font-mono text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">اللون الثانوي التفاعلي (Secondary)</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={state.designSettings.secondaryColor}
                  onChange={(e) => handleUpdateDesign({ ...state.designSettings, secondaryColor: e.target.value })}
                  className="w-10 h-10 border border-brand-primary/30 rounded bg-transparent"
                />
                <input
                  type="text"
                  value={state.designSettings.secondaryColor}
                  onChange={(e) => handleUpdateDesign({ ...state.designSettings, secondaryColor: e.target.value })}
                  className="flex-1 bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 text-white font-mono text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">اللون التأكيدي اللامع (Accent)</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={state.designSettings.accentColor}
                  onChange={(e) => handleUpdateDesign({ ...state.designSettings, accentColor: e.target.value })}
                  className="w-10 h-10 border border-brand-primary/30 rounded bg-transparent"
                />
                <input
                  type="text"
                  value={state.designSettings.accentColor}
                  onChange={(e) => handleUpdateDesign({ ...state.designSettings, accentColor: e.target.value })}
                  className="flex-1 bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 text-white font-mono text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">شكل استدارة الحواف (Border Radius)</label>
              <select
                value={state.designSettings.borderRadius}
                onChange={(e) => handleUpdateDesign({ ...state.designSettings, borderRadius: e.target.value as any })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              >
                <option value="none">حادة جداً (None)</option>
                <option value="sm">استدارة خفيفة (Small)</option>
                <option value="md">استدارة متوسطة (Medium)</option>
                <option value="lg">استدارة كبيرة (Large)</option>
                <option value="xl">استدارة فاخرة (XL)</option>
                <option value="2xl">دائرية متميزة (2XL)</option>
                <option value="3xl">دائرية ناعمة جداً (3XL)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">نمط الخط العام للموقع (Font Family)</label>
              <select
                value={state.designSettings.fontFamily}
                onChange={(e) => handleUpdateDesign({ ...state.designSettings, fontFamily: e.target.value as any })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              >
                <option value="sans">Plus Jakarta Sans (افتراضي)</option>
                <option value="display">Space Grotesk (تقني فاخر)</option>
                <option value="mono">Fira Code (مونو كود)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-300">قوة تأثير الزجاج (Glassmorphism Force)</label>
              <select
                value={state.designSettings.glassmorphismForce}
                onChange={(e) => handleUpdateDesign({ ...state.designSettings, glassmorphismForce: e.target.value as any })}
                className="w-full bg-[#1F0A34]/50 border border-brand-primary/30 rounded-lg px-3 py-2 text-white"
              >
                <option value="low">خفيف جداً (Low)</option>
                <option value="medium">متوسط متوازن (Medium)</option>
                <option value="high">قوي وضبابي (High)</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Save indicators */}
      <div className="pt-4 border-t border-brand-primary/20 mt-6 text-center">
        <button
          onClick={onClose}
          className="w-full bg-brand-secondary/80 hover:bg-brand-secondary text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer"
        >
          <Save className="w-4 h-4" /> حفظ التعديل محلياً
        </button>
        <p className="text-[10px] text-gray-400 mt-2">
          يتم مزامنة التعديلات وحفظها تلقائياً. اضغط على زر "Publish" لنشر التعديلات النهائية على الويب.
        </p>
      </div>
    </motion.div>
  );
};
