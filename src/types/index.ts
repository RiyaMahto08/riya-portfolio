export interface Project {
  id: string;
  title: string;
  tagline?: string;
  description: string;
  category: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  featured: boolean;
  features?: string[];
  highlights?: string[];
  details?: {
    overview: string;
    architectureOrWorkflow: string[];
    outcomes: string[];
  };
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
  }[];
}

export interface Internship {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type?: string;
  description: string[];
  technologies?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer?: string;
  organisation?: string;
  platform?: string;
  description?: string;
  issueDate?: string;
  credentialUrl?: string;
  badgeUrl?: string;
  category?: string;
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  specialisation?: string;
  board?: string;
  location?: string;
  duration?: string;
  type: 'higher-education' | 'senior-secondary' | 'secondary';
}

export interface NavItem {
  label: string;
  href: string;
}
