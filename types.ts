export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: 'core' | 'enterprise' | 'infrastructure' | 'platform';
  details: string[];
  techStack: string[];
  metrics: { label: string; value: string };
}

export interface TechnologyNode {
  id: string;
  label: string;
  angle: number;
  speed: number;
  distance: number;
  size: number;
  color: string;
  category: string;
  details: string;
  status: 'active' | 'synced' | 'indexing';
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  longDescription: string;
  tags: string[];
  metrics: { label: string; value: string; trend: 'up' | 'stable' };
  color: string; // Tailwind color string for accents
  dashboardSnapshot: {
    labels: string[];
    data: number[];
  };
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix: string;
  description: string;
  trend: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  avatarSeed: string; // for stylish vector visual avatar generator
  impactMetric: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
