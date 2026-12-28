export interface ProjectItem {
  id?: string;
  title: string;
  summary: string;
  description: string;
  technologies: string[];
  category: 'Mobile' | 'Web' | 'Full Stack' | 'Other';
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  apkUrl?: string;
  featured: boolean;
  highlights?: string[];
  year?: string;
  order?: number;
  createdAt?: Date | any;
  updatedAt?: Date | any;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt?: Date | any;
}

export interface PortfolioProfile {
  brandName: string;
  fullName: string;
  roleTitle: string;
  tagline: string;
  bio: string;
  location: string;
  timezone: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  githubUrl: string;
  linkedinUrl: string;
  availability: string;
  updatedAt?: Date | any;
}

export interface SkillItem {
  name: string;
  level: number;
  note: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  icon: string;
  skills: SkillItem[];
}

export interface ServiceOffering {
  title: string;
  description: string;
  icon: string;
  highlights: string[];
  routeLink?: string;
  routeLabel?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
}
