export interface GalleryImage {
  src: string;
  alt: string;
}

export interface SocialLinks {
  whatsapp: string;
  facebook: string;
  x: string;
  linkedin: string;
  instagram: string;
  youtube: string;
}

export interface AngelOneApSettings {
  companyName: string;
  displayName: string;
  nseCode: string;
  bseCode: string;
  mcxCode: string;
  heroKicker: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  connectHeadline: string;
  connectSubtext: string;
  partnerDisclosure: string;
}

export interface SiteSettings {
  phone: string;
  phoneRaw: string;
  email: string;
  officeAddress: string;
  googleMapsUrl: string;
  officeHours: string;
  founderName: string;
  founderRole: string;
  founderImage: string;
  arnNumber: string;
  social: SocialLinks;
  aboutGallery: GalleryImage[];
  angelOneAp: AngelOneApSettings;
  updatedAt: string;
}

export const DEFAULT_ABOUT_GALLERY: GalleryImage[] = [
  { src: '/images/office-lounge.jpg', alt: 'Nivesharambh Client Lounge' },
  { src: '/images/insight-feature.jpg', alt: 'Market Insights & Planning Desk' },
  { src: '/images/hero-slide-1.jpg', alt: 'Client Workspace' },
  { src: '/images/hero-slide-2.jpg', alt: 'Client Meeting Desk' },
  { src: '/images/hero-slide-3.jpg', alt: 'Portfolio Review Room' },
  { src: '/images/founder-portrait.jpg', alt: 'Principal Wealth Desk' },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phone: '+91 98110 45678',
  phoneRaw: '+919811045678',
  email: 'hello@nivesharambh.com',
  officeAddress: '504 The View Building, 01 Lead Colony, Near Vishal Megha Mart, Indore, Madhya Pradesh 452001, India',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nivesharambh%2C+504+The+View+Building%2C+01+Lead+Colony%2C+Near+Vishal+Megha+Mart%2C+Indore%2C+Madhya+Pradesh+452001',
  officeHours: 'Mon – Sat • 10:00 AM – 6:30 PM IST',
  founderName: 'Rajesh Sharma',
  founderRole: 'Founder & AMFI-Registered Mutual Fund Distributor',
  founderImage: '/images/founder-portrait.jpg',
  arnNumber: 'ARN-DIPTESH TIWARI-151993',
  social: {
    whatsapp: 'https://wa.me/919811045678',
    facebook: 'https://www.facebook.com',
    x: '',
    linkedin: 'https://www.linkedin.com',
    instagram: 'https://www.instagram.com',
    youtube: 'https://www.youtube.com',
  },
  aboutGallery: DEFAULT_ABOUT_GALLERY,
  angelOneAp: {
    companyName: 'NIVESHARAMBH',
    displayName: 'Nivesharambh',
    nseCode: 'AP0397110031',
    bseCode: 'BSE -AP0106120140460',
    mcxCode: 'MCX/AP/59808',
    heroKicker: 'EXPLORE A BUSINESS OPPORTUNITY',
    heroTitlePrefix: 'Build Your Stock Broking Business',
    heroTitleHighlight: 'with Angel One.',
    heroSubtitle:
      'Explore the Authorised Person opportunity with Nivesharambh. Understand eligibility, the partnership process and how to take the next step.',
    connectHeadline: 'Interested to partner with Angel One?',
    connectSubtext: 'Connect with our Indore desk to explore Authorised Person onboarding.',
    partnerDisclosure:
      'This is a business enquiry / lead-generation page operated by the Authorised Person and is not the official Angel One website.',
  },
  updatedAt: '2026-12-01T00:00:00.000Z',
};
