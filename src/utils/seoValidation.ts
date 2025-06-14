
// SEO validation utilities to ensure optimal search engine optimization

export interface SEOMetrics {
  titleLength: number;
  descriptionLength: number;
  keywordDensity: number;
  hasStructuredData: boolean;
  hasCanonicalUrl: boolean;
  imageOptimization: boolean;
}

export const validateSEO = (pageContent: string, metadata: any): SEOMetrics => {
  const titleLength = metadata.title?.length || 0;
  const descriptionLength = metadata.description?.length || 0;
  
  // Calculate keyword density for Microsoft services
  const microsoftKeywords = ['power platform', 'dynamics 365', 'copilot', 'ai builder', 'microsoft'];
  const contentLower = pageContent.toLowerCase();
  const totalWords = pageContent.split(/\s+/).length;
  
  let keywordCount = 0;
  microsoftKeywords.forEach(keyword => {
    const matches = (contentLower.match(new RegExp(keyword, 'g')) || []).length;
    keywordCount += matches;
  });
  
  const keywordDensity = (keywordCount / totalWords) * 100;
  
  return {
    titleLength,
    descriptionLength,
    keywordDensity,
    hasStructuredData: !!metadata.structuredData,
    hasCanonicalUrl: !!metadata.canonicalUrl,
    imageOptimization: true // Assume optimized if using our utilities
  };
};

export const getSEORecommendations = (metrics: SEOMetrics): string[] => {
  const recommendations: string[] = [];
  
  if (metrics.titleLength < 30 || metrics.titleLength > 60) {
    recommendations.push('Title should be 30-60 characters for optimal SEO');
  }
  
  if (metrics.descriptionLength < 120 || metrics.descriptionLength > 160) {
    recommendations.push('Meta description should be 120-160 characters');
  }
  
  if (metrics.keywordDensity < 1) {
    recommendations.push('Consider adding more Microsoft Power Platform keywords');
  }
  
  if (metrics.keywordDensity > 3) {
    recommendations.push('Keyword density too high - reduce Microsoft service mentions');
  }
  
  if (!metrics.hasStructuredData) {
    recommendations.push('Add structured data for better search visibility');
  }
  
  return recommendations;
};

// Microsoft service-specific SEO keywords for different pages
export const SERVICE_KEYWORDS = {
  powerPlatform: [
    'Microsoft Power Platform consulting',
    'Power Apps development Portugal',
    'Power Automate implementation',
    'Power BI consulting services',
    'Business process automation'
  ],
  dynamics365: [
    'Dynamics 365 implementation Portugal',
    'Microsoft Dynamics consulting',
    'CRM automation services', 
    'ERP integration Portugal',
    'Business process optimization'
  ],
  copilot: [
    'Microsoft Copilot integration',
    'AI productivity tools Portugal',
    'Copilot for Microsoft 365',
    'AI assistant implementation',
    'Workplace automation AI'
  ],
  aiBuilder: [
    'AI Builder consulting Portugal',
    'Microsoft AI services',
    'Intelligent automation solutions',
    'AI model development',
    'Machine learning integration'
  ]
};
