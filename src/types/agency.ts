export type ServiceIconKey =
  | 'globe'
  | 'building'
  | 'graduation'
  | 'utensils'
  | 'shopping'
  | 'user'
  | 'cpu';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string;
  icon: ServiceIconKey;
  featured?: boolean;
}

export type ProjectCategory = 'All' | 'Food Tech' | 'Healthcare' | 'Web Apps' | 'Custom';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  technologies: string[];
  screenshot: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  demoType?: 'smite-bite' | 'hospital' | 'external';
  outcomeMetric: string;
  isCustom?: boolean;
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  projectType: string;
  projectDetails: string;
  submittedAt: string;
}
