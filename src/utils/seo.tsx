import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title: string;
  description: string;
  keywords: string;
  canonical?: string;
  ogImage?: string;
  structuredData?: object;
}

export function SEO({ title, description, keywords, canonical, ogImage, structuredData }: SEOProps) {
  const location = useLocation();
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://solaceegypt.com';
  const fullUrl = canonical || `${siteUrl}${location.pathname}`;
  const defaultImage = 'https://static.readdy.ai/image/482395f81e1eddea0bedaf0f50690b35/485366141a7a52ca3c953f7ad511fbf1.png';

  useEffect(() => {
    // Update title
    document.title = title;

    // Update meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    };

    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:url', fullUrl, true);
    updateMetaTag('og:image', ogImage || defaultImage, true);

    // Update canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullUrl);

    // Update last-modified
    const today = new Date().toISOString().split('T')[0];
    updateMetaTag('last-modified', today);

    // Add structured data if provided
    if (structuredData) {
      let scriptTag = document.querySelector('script[type="application/ld+json"]');
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(structuredData);
    }
  }, [title, description, keywords, fullUrl, ogImage, structuredData]);

  return null;
}

// Structured Data Generators
export const generateOrganizationSchema = () => {
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://solaceegypt.com';
  
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Solace Egypt',
    description: 'All-inclusive Arabic and Qur\'an immersion programmes in Cairo, Egypt for international Muslim students',
    url: siteUrl,
    logo: 'https://static.readdy.ai/image/482395f81e1eddea0bedaf0f50690b35/485366141a7a52ca3c953f7ad511fbf1.png',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cairo',
      addressCountry: 'EG'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '30.0444',
      longitude: '31.2357'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      email: 'egypt@solaceco.org',
      availableLanguage: ['en', 'ar']
    },
    sameAs: [
      'https://www.instagram.com/solace.egypt',
      'https://www.tiktok.com/@solace.egypt'
    ]
  };
};

export const generateCourseSchema = () => {
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://solaceegypt.com';
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Arabic & Qur\'an Immersion Programme',
    description: 'Comprehensive Arabic and Qur\'an study programme in Cairo, Egypt with accommodation, meals, and full support',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Solace Egypt',
      url: siteUrl
    },
    courseCode: 'SOLACE-EGYPT',
    hasCourseInstance: [
      {
        '@type': 'CourseInstance',
        courseMode: 'onsite',
        duration: 'P6W',
        location: {
          '@type': 'Place',
          name: 'Cairo, Egypt',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Cairo',
            addressCountry: 'EG'
          }
        }
      }
    ],
    offers: {
      '@type': 'Offer',
      category: 'Educational',
      priceCurrency: 'GBP',
      price: '600',
      availability: 'https://schema.org/InStock'
    }
  };
};

export const generateFAQSchema = (faqs: Array<{ question: string; answer: string }>) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
};

export const generateWebPageSchema = (name: string, description: string) => {
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://solaceegypt.com';
  
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: siteUrl,
    publisher: {
      '@type': 'EducationalOrganization',
      name: 'Solace Egypt',
      logo: {
        '@type': 'ImageObject',
        url: 'https://static.readdy.ai/image/482395f81e1eddea0bedaf0f50690b35/485366141a7a52ca3c953f7ad511fbf1.png'
      }
    }
  };
};

export const seoConfig: Record<string, SEOProps> = {
  '/privacy-policy': {
    title: 'Privacy Policy | Solace Egypt - Data Protection & Your Rights',
    description: 'Read our Privacy Policy to understand how Solace Egypt collects, uses, and protects your personal information. Learn about your data protection rights under UK GDPR.',
    keywords: 'privacy policy, data protection, GDPR, personal information, Solace Egypt, data privacy, UK data protection',
    canonical: '/privacy-policy',
    ogType: 'website',
  },
};
