export interface GalleryImage {
  src: string;
  alt: string;
}

export interface SocialLinks {
  whatsapp: string;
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
  { src: '/images/office-lounge.jpg', alt: 'Nivesh Arambh Advisory Lounge' },
  { src: '/images/insight-feature.jpg', alt: 'Research & Planning Desk' },
  { src: '/images/hero-slide-1.jpg', alt: 'Advisory Workspace' },
  { src: '/images/hero-slide-2.jpg', alt: 'Client Meeting Desk' },
  { src: '/images/hero-slide-3.jpg', alt: 'Portfolio Review Room' },
  { src: '/images/founder-portrait.jpg', alt: 'Principal Wealth Advisory Desk' },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phone: '+91 98110 45678',
  phoneRaw: '+919811045678',
  email: 'hello@nivesharambh.com',
  officeAddress: 'Vijay Nagar, Indore, Madhya Pradesh – 452010, India',
  officeHours: 'Mon – Sat • 10:00 AM – 6:30 PM IST',
  founderName: 'Rajesh Sharma',
  founderRole: 'Founder & Principal Wealth Advisor',
  founderImage: '/images/founder-portrait.jpg',
  arnNumber: 'ARN-XXXXXX (AMFI Registered)',
  social: {
    whatsapp: 'https://wa.me/919811045678',
    linkedin: 'https://www.linkedin.com',
    instagram: 'https://www.instagram.com',
    youtube: 'https://www.youtube.com',
  },
  aboutGallery: DEFAULT_ABOUT_GALLERY,
  angelOneAp: {
    companyName: 'NIVESH ARAMBH',
    displayName: 'Nivesh Arambh',
    nseCode: 'AP-NSE-XXXXXX',
    bseCode: 'AP-BSE-XXXXXXXXX',
    mcxCode: 'MCX/AP/XXXXXX',
    heroKicker: 'EXPLORE A BUSINESS OPPORTUNITY',
    heroTitlePrefix: 'Build Your Stock Broking Business',
    heroTitleHighlight: 'with Angel One.',
    heroSubtitle:
      'Explore the Authorised Person opportunity with Nivesh Arambh. Understand eligibility, the partnership process and how to take the next step.',
    connectHeadline: 'Interested to partner with Angel One?',
    connectSubtext: 'Be part of our 11000+ strong business partners community.',
    partnerDisclosure:
      'This is a business enquiry / lead-generation page operated by the Authorised Person and is not the official Angel One website.',
  },
  updatedAt: '2026-12-01T00:00:00.000Z',
};
