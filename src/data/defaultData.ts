import { CmsState } from '../types';

export const defaultData: CmsState = {
  sections: [
    {
      id: 'section-hero',
      type: 'hero',
      title: 'We Don\'t Just Design.',
      subtitle: 'We Build Businesses That Grow.',
      description: 'Ascorax helps businesses grow through premium design, AI-powered content, high-converting landing pages, and creative marketing systems that turn attention into loyal customers.',
      btn1Text: 'Start Your Project',
      btn1Link: 'https://instagram.com/ascorax', // Instagram DM redirect
      btn2Text: 'View Our Work',
      btn2Link: '#section-portfolio',
      isVisible: true,
      order: 1,
      style: {
        paddingTop: '32',
        paddingBottom: '32',
        backgroundGlow: true,
        shadowType: 'glowing',
        animationType: 'slide-up'
      }
    },
    {
      id: 'section-services',
      type: 'services',
      title: 'Our Growth Solutions',
      subtitle: 'Expertise Crafted for Hyper-Growth',
      description: 'We combine cutting-edge creative design with battle-tested conversion strategies to deliver assets that scale your revenue.',
      isVisible: true,
      order: 2,
      style: {
        paddingTop: '24',
        paddingBottom: '24',
        backgroundGlow: false,
        shadowType: 'none',
        animationType: 'fade-in'
      }
    },
    {
      id: 'section-why-us',
      type: 'why-us',
      title: 'Why Ambitious Brands Choose Ascorax',
      subtitle: 'We don\'t design for likes. We design for growth.',
      description: 'We replace outdated agencies with a speed-first, high-fidelity design engine that drives clear business outcomes.',
      isVisible: true,
      order: 3,
      style: {
        paddingTop: '24',
        paddingBottom: '24',
        backgroundGlow: true,
        shadowType: 'none',
        animationType: 'scale-up'
      }
    },
    {
      id: 'section-portfolio',
      type: 'portfolio',
      title: 'Selected Visual Works',
      subtitle: 'Craftsmanship in Every Pixel',
      description: 'Explore our curated portfolio of high-converting visual architectures, elite landing pages, and cinematic advertisements.',
      isVisible: true,
      order: 4,
      style: {
        paddingTop: '24',
        paddingBottom: '24',
        backgroundGlow: false,
        shadowType: 'none',
        animationType: 'fade-in'
      }
    },
    {
      id: 'section-videos',
      type: 'videos',
      title: 'Cinematic Motion Works',
      subtitle: 'Short-Form Reels, TikToks & AI Video Ads',
      description: 'Scroll-stopping edits and high-impact cinematic video ads crafted to capture attention and maximize audience retention.',
      isVisible: true,
      order: 5,
      style: {
        paddingTop: '24',
        paddingBottom: '24',
        backgroundGlow: true,
        shadowType: 'glowing',
        animationType: 'slide-up'
      }
    },
    {
      id: 'section-images',
      type: 'images',
      title: 'Behance-Style Image Showcase',
      subtitle: 'Visual Identity, Thumbnails & Ads',
      description: 'An immersive masonry grid showcasing high-CTR thumbnails, social creatives, and premium product image architectures.',
      isVisible: false,
      order: 6,
      style: {
        paddingTop: '24',
        paddingBottom: '24',
        backgroundGlow: false,
        shadowType: 'none',
        animationType: 'fade-in'
      }
    },
    {
      id: 'section-steps',
      type: 'steps',
      title: 'Our Simple Process',
      subtitle: 'From Vision to Market Dominance in 4 Steps',
      description: 'No endless meetings. No corporate red tape. Just high-velocity execution tailored to your specific goals.',
      isVisible: true,
      order: 7,
      style: {
        paddingTop: '24',
        paddingBottom: '24',
        backgroundGlow: false,
        shadowType: 'none',
        animationType: 'scale-up'
      }
    },
    {
      id: 'section-testimonials',
      type: 'testimonials',
      title: 'Backed by Ambitious Founders',
      subtitle: 'Hear It From Our Creative Partners',
      description: 'We form close, lasting partnerships with brands looking to define the future of their industries.',
      isVisible: false,
      order: 8,
      style: {
        paddingTop: '24',
        paddingBottom: '24',
        backgroundGlow: true,
        shadowType: 'none',
        animationType: 'fade-in'
      }
    },
    {
      id: 'section-faq',
      type: 'faq',
      title: 'Frequently Asked Questions',
      subtitle: 'Everything You Need to Know',
      description: 'Clear answers about working with Ascorax, turnaround times, and getting your project started.',
      isVisible: false,
      order: 9,
      style: {
        paddingTop: '24',
        paddingBottom: '24',
        backgroundGlow: false,
        shadowType: 'none',
        animationType: 'slide-up'
      }
    },
    {
      id: 'section-footer',
      type: 'footer',
      title: 'Ready to Grow Your Brand?',
      subtitle: 'Let\'s build something exceptional together.',
      description: 'Stop letting potential customers slide by with average design. Upgrade to Ascorax premium design, video, and growth systems.',
      btn1Text: 'Start Your Project',
      btn1Link: 'https://instagram.com/ascorax',
      isVisible: true,
      order: 10,
      style: {
        paddingTop: '32',
        paddingBottom: '32',
        backgroundGlow: true,
        shadowType: 'glowing',
        animationType: 'scale-up'
      }
    }
  ],
  services: [
    {
      id: 'srv-1',
      title: 'Social Media Design',
      description: 'Professional social media content designed to increase engagement, build prestige, and strengthen your brand.',
      icon: 'Layers',
      price: '',
      isVisible: true,
      order: 1
    },
    {
      id: 'srv-2',
      title: 'Short-form Video Editing',
      description: 'Professional editing for TikTok, Reels, and Shorts with hook-based titles and dynamic sound design that keeps viewers watching.',
      icon: 'Video',
      price: '',
      isVisible: true,
      order: 2
    },
    {
      id: 'srv-3',
      title: 'Landing Page Design',
      description: 'High-converting luxury landing pages engineered around psychology, copy, and clean typography focused on generating sales.',
      icon: 'Layout',
      price: '',
      isVisible: true,
      order: 3
    },
    {
      id: 'srv-4',
      title: 'Product Image Design',
      description: 'Premium product visuals, background manipulation, and glossy 3D renders built to improve trust and boost conversions.',
      icon: 'Camera',
      price: '',
      isVisible: true,
      order: 4
    },
    {
      id: 'srv-5',
      title: 'Advertising Creatives',
      description: 'Eye-catching advertising graphics and visual copy combinations designed to maximize direct response CTR and campaign performance.',
      icon: 'Compass',
      price: '',
      isVisible: true,
      order: 5
    },
    {
      id: 'srv-6',
      title: 'AI Video Ads',
      description: 'Cinematic AI-generated advertisements, visual prompt masterpieces, and atmospheric sound design built to attract instant viral attention.',
      icon: 'Sparkles',
      price: '',
      isVisible: true,
      order: 6
    },
    {
      id: 'srv-7',
      title: 'YouTube Thumbnails',
      description: 'High CTR thumbnail concepts featuring hyper-realistic lighting, clean focal points, and clear typography designed to explode impressions.',
      icon: 'Tv',
      price: '',
      isVisible: true,
      order: 7
    },
    {
      id: 'srv-8',
      title: 'AI UGC Videos',
      description: 'Authentic creator-style commercials crafted to build trust, spark engagement, and turn attention into measurable business growth.',
      icon: 'Video',
      price: '',
      isVisible: true,
      order: 8
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Zenith SaaS Landing Page',
      category: 'Landing Pages',
      description: 'Zenith needed a highly polished SaaS landing page to launch their automated marketing suite. We designed a pixel-perfect, dark-mode landing page with floating elements, custom 3D icons, and dynamic interactive cards.',
      result: 'The landing page achieved an 18.4% conversion rate during launch week, resulting in over 1,200 new sign-ups.',
      coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80'
      ],
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-34282-large.mp4',
      isVisible: true,
      isHeroFeatured: true,
      serviceId: 'srv-3'
    },
    {
      id: 'proj-2',
      title: 'Cyberpunk Apparel Brand Reels',
      category: 'Videos',
      description: 'A multi-part short-form cinematic editing campaign for a premium streetwear brand. Emphasized dramatic sound design, speed ramping, neon visual effects, and glitch transitions.',
      result: 'Accumulated over 2.4 million views across Instagram Reels and TikTok, increasing direct-to-consumer store visits by 45%.',
      coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80'
      ],
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-look-of-a-man-in-sunglasses-43187-large.mp4',
      isVisible: true,
      isHeroFeatured: true,
      serviceId: 'srv-2'
    },
    {
      id: 'proj-3',
      title: 'Volta Energy Drink Creative Ad',
      category: 'AI Ads',
      description: 'Cinematic AI video advertisement utilizing advanced image-to-video diffusion. Showcased liquid simulation, electric visual effects, and an atmospheric electronic backing track.',
      result: 'Outperformed client\'s previous video ads by 300% on ROAS (Return on Ad Spend), with an average cost per click of $0.18.',
      coverImage: 'https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&w=800&q=80'
      ],
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-energy-drink-can-with-neon-lights-animation-43512-large.mp4',
      isVisible: true,
      isHeroFeatured: true,
      serviceId: 'srv-6'
    },
    {
      id: 'proj-4',
      title: 'Aura Premium Skincare Shoot',
      category: 'Product Images',
      description: 'A luxurious product visual layout using 3D renders combined with soft-lit photography. Designed to convey organic purity, minimalism, and premium elegance.',
      result: 'Used in Facebook/Instagram retargeting ads, resulting in a 34% increase in cart value.',
      coverImage: 'https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80'
      ],
      isVisible: true,
      isHeroFeatured: false,
      serviceId: 'srv-4'
    },
    {
      id: 'proj-5',
      title: 'Solitude Finance Thumbnail Pack',
      category: 'Thumbnails',
      description: 'A series of click-optimized thumbnails for a luxury financial podcast. Created high-contrast facial renders, deep-shadow vector graphics, and glossy gold and silver typographic accents.',
      result: 'Boosted average click-through-rate (CTR) from 4.2% to 11.8% over a 30-day monitoring period.',
      coverImage: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80'
      ],
      isVisible: true,
      isHeroFeatured: false,
      serviceId: 'srv-7'
    },
    {
      id: 'proj-6',
      title: 'Apex Crypto Social Grid',
      category: 'Social Media',
      description: 'An elite carousel deck and daily story designs for a top-tier digital assets manager. Focused on futuristic technical charts styled with deep purples, neon cyan accents, and glass cards.',
      result: 'Increased the account\'s follower base by 18,000 in under three weeks, purely via organic shares.',
      coverImage: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80'
      ],
      isVisible: true,
      isHeroFeatured: false,
      serviceId: 'srv-1'
    }
  ],
  videos: [
    {
      id: 'vid-1',
      title: 'Neon Cyberpunk Streetwear Launch',
      category: 'Reels / TikTok',
      coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-look-of-a-man-in-sunglasses-43187-large.mp4',
      isVisible: true,
      order: 1
    },
    {
      id: 'vid-2',
      title: 'Atmospheric AI Liquid Gold',
      category: 'AI Video Ads',
      coverImage: 'https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-energy-drink-can-with-neon-lights-animation-43512-large.mp4',
      isVisible: true,
      order: 2
    },
    {
      id: 'vid-3',
      title: 'Minimalist Clock Design Sequence',
      category: 'Commercials',
      coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-working-hours-passing-by-fast-41551-large.mp4',
      isVisible: true,
      order: 3
    }
  ],
  images: [
    {
      id: 'img-1',
      title: 'Luxe Cologne Gloss Render',
      imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
      aspectRatio: '3:4',
      isVisible: true,
      order: 1
    },
    {
      id: 'img-2',
      title: 'Futuristic HUD Interface Asset',
      imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
      aspectRatio: '16:9',
      isVisible: true,
      order: 2
    },
    {
      id: 'img-3',
      title: 'Crypto Coin Render Dark',
      imageUrl: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80',
      aspectRatio: '1:1',
      isVisible: true,
      order: 3
    },
    {
      id: 'img-4',
      title: 'Atmospheric Brand Identity Card',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      aspectRatio: '9:16',
      isVisible: true,
      order: 4
    },
    {
      id: 'img-5',
      title: 'Tech Dashboard Preview UI',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      aspectRatio: '4:3',
      isVisible: true,
      order: 5
    },
    {
      id: 'img-6',
      title: 'Luxury Serum Aesthetic Studio',
      imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      aspectRatio: '3:4',
      isVisible: true,
      order: 6
    }
  ],
  testimonials: [],
  faqs: [],
  websiteSettings: {
    brandName: 'Ascorax',
    brandTagline: 'We Don\'t Just Design. We Build Businesses That Grow.',
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80',
    instagramUrl: 'https://instagram.com/ascorax',
    whatsappUrl: 'https://wa.me/966500000000',
    tiktokUrl: 'https://tiktok.com/@ascorax',
    email: 'founders@ascorax.com',
    seoTitle: 'Ascorax Digital Agency - Premium Visual & Conversion Systems',
    seoDescription: 'Ascorax builds luxury design assets, high-CTR thumbnails, cinematic video ads, and ultra-high converting landing pages designed for hyper-growth.',
    databaseMode: 'local',
    supabaseUrl: '',
    supabaseKey: '',
    cloudinaryCloudName: '',
    cloudinaryUploadPreset: ''
  },
  designSettings: {
    primaryColor: '#2C0051',
    secondaryColor: '#7B2CF5',
    accentColor: '#E9D5FF',
    backgroundColor: '#0B0116',
    fontFamily: 'sans',
    borderRadius: '2xl',
    animationSpeed: 'medium',
    glassmorphismForce: 'medium'
  },
  messages: [
    {
      id: 'msg-1',
      name: 'Khalid Al-Mansoori',
      email: 'khalid@apexventures.co',
      message: 'Greetings Ascorax. I run a venture capital fund in Riyadh and we need high-end premium pitch deck visual design and landing page architectures for our portfolio startups. Let\'s schedule a call.',
      timestamp: '2026-07-09T14:30:00Z',
      isRead: false
    },
    {
      id: 'msg-2',
      name: 'Sophia Dupont',
      email: 'sophia@luxeaesthetics.fr',
      message: 'Hello! I am highly interested in your AI Cinematic Video Ads and premium skincare product photography shoot. Do you have a retainer available for monthly assets?',
      timestamp: '2026-07-09T10:15:00Z',
      isRead: true
    }
  ],
  instagramClicks: 0,
  whatsappClicks: 0
};
