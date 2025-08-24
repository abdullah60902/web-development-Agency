// Based on section 5) Data Models (CMS Schemas – example)

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  // For simplicity, I'll keep complex fields as strings for now.
  // In a real implementation, these would be structured objects.
  features: string[];
  processSteps: string[];
  pricingTiers: string; // Placeholder
  faqs: { q: string; a: string }[];
  heroImage: string;
}

export interface CaseStudy {
  slug: string;
  title:string;
  client: string;
  industry: string;
  summary: string;
  problem: string;
  solution: string;
  results: string; // Placeholder
  metrics: { label: string; value: string }[];
  stack: string[];
  coverImage: string;
  gallery: string[];
  videoUrl?: string;
  testimonialRef?: string; // ID of a testimonial
}

export interface Job {
  slug: string;
  title: string;
  team: 'Engineering' | 'Design' | 'Marketing' | 'Management';
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  location: string;
  description: string; // Markdown text
  requirements: string[];
  niceToHave: string[];
  salaryRange?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Markdown text
  tags: string[];
  coverImage: string;
  authorRef: string; // ID of a team member
  publishedAt: string; // ISO date string
}
