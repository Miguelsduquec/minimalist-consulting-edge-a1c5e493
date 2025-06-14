
// Image optimization utilities for better SEO and performance

export const generateImageAlt = (context: string, subject?: string): string => {
  const baseAlt = subject ? `${subject} - ` : '';
  const contextMap: Record<string, string> = {
    'hero': 'Microsoft Power Platform & Copilot Consultant in Portugal',
    'about': 'Professional Microsoft consultant and automation expert',
    'services': 'Power Platform and Dynamics 365 consulting services',
    'testimonial': 'Client testimonial for Microsoft automation services',
    'blog': 'Microsoft Power Platform and AI insights',
    'case-study': 'Real-world Power Platform implementation results'
  };
  
  return `${baseAlt}${contextMap[context] || 'Microsoft Power Platform consulting'}`;
};

export const generateImageSrc = (imageName: string, size?: 'sm' | 'md' | 'lg' | 'xl'): string => {
  const sizeMap = {
    sm: '400',
    md: '800', 
    lg: '1200',
    xl: '1600'
  };
  
  const width = size ? sizeMap[size] : '800';
  return `/images/${imageName}?w=${width}&q=80&f=webp`;
};

export const preloadImages = (images: string[]): void => {
  images.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  });
};

// Critical images that should be preloaded
export const CRITICAL_IMAGES = [
  '/lovable-uploads/47debf34-84f3-4549-9bd2-b6087b41af77.png', // Miguel's photo
];
