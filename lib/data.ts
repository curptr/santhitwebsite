export type InquiryTabKey = 'consultation' | 'quote' | 'support' | 'training';

export interface InquiryTabConfig {
  key: InquiryTabKey;
  tabLabel: string;
  heading: string;
  subcopy: string;
  contextLabel: string;
  options: string[];
  submitLabel: string;
  detailsPlaceholder: string;
  responseNote: string;
}

export interface SubmittedInquiry {
  referenceId: string;
  tab: InquiryTabKey;
  fullName: string;
  email: string;
  organization: string;
  contextSelection: string;
  details: string;
  createdAt: string;
  responseEta: string;
}

export const TAB_CONFIGS: Record<InquiryTabKey, InquiryTabConfig> = {
  consultation: {
    key: 'consultation',
    tabLabel: 'IT Consultation',
    heading: 'Book an IT Consultation',
    subcopy: 'Schedule a 30-minute discovery session with a senior San Thit architect.',
    contextLabel: 'Focus area',
    options: [
      'IT Solution Development',
      'Cloud & Infrastructure',
      'IT Consulting & Audit',
      'Digital Transformation Roadmap',
    ],
    submitLabel: 'Book an IT Consultation',
    detailsPlaceholder: 'Share your goals, timeline, or current system challenges...',
    responseNote: 'Typical response within 1 business day (urgent support < 15m).',
  },
  quote: {
    key: 'quote',
    tabLabel: 'Project Quote',
    heading: 'Request a Project Quote',
    subcopy: 'Share your project scope and timeline for a clear, itemized proposal.',
    contextLabel: 'Project type',
    options: [
      'Custom Web / ERP Platform',
      'Cloud Migration & Hosting',
      'Office Network & Security',
      'Full System Integration',
    ],
    submitLabel: 'Request a Project Quote',
    detailsPlaceholder: 'Outline key deliverables, target launch window, or integration needs...',
    responseNote: 'Detailed itemized proposals are typically delivered within 2 business days.',
  },
  support: {
    key: 'support',
    tabLabel: 'Tech Support',
    heading: 'Get Technical Support',
    subcopy: 'Open a priority support ticket for rapid remote or on-site Yangon assistance.',
    contextLabel: 'Urgency level',
    options: [
      'Critical — System Down (< 15m)',
      'High — Team Impacted',
      'Standard — Maintenance Request',
      'Managed SLA Inquiry',
    ],
    submitLabel: 'Open Support Ticket',
    detailsPlaceholder: 'Describe the affected system, error message, and best phone number to reach you...',
    responseNote: 'Critical outages receive callback triage in under 15 minutes, 24/7.',
  },
  training: {
    key: 'training',
    tabLabel: 'IT Training',
    heading: 'Enroll in IT Training',
    subcopy: 'Register individuals or corporate teams for hands-on workshops at San Thit.',
    contextLabel: 'Training track',
    options: [
      'Cloud & DevOps Fundamentals',
      'Enterprise Software & ERP Usage',
      'Cybersecurity Awareness',
      'Custom Corporate Bootcamp',
    ],
    submitLabel: 'Enroll in IT Training',
    detailsPlaceholder: 'Let us know your team size, preferred schedule, and skill level...',
    responseNote: 'Cohort schedules and corporate workshop syllabi are sent within 1 business day.',
  },
};

export const TAB_ORDER: InquiryTabKey[] = ['consultation', 'quote', 'support', 'training'];

export const HERO_METRICS = [
  { value: '99.9%', label: 'Cloud Uptime SLA' },
  { value: '< 15m', label: 'Support Response' },
  { value: '5 Pillars', label: 'End-to-End IT Care' },
] as const;

export const OFFICE_CONTACT = {
  companyName: 'San Thit',
  fullTitle: 'SAN THIT — IT Solution, Consultant and Support',
  tagline: 'Building a Smarter Digital Future Together',
  address: 'No. 123, Innovation Street, Yangon, Myanmar',
  phoneDisplay: '+95 9 123 456 789',
  phoneHref: 'tel:+959123456789',
  email: 'info@santhit.com',
  emailHref: 'mailto:info@santhit.com',
  website: 'www.santhit.com',
  websiteHref: '#top',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Consulting', href: '#consulting' },
  { label: 'Training', href: '#training' },
  { label: 'Support', href: '#support' },
] as const;
