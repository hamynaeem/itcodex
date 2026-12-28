import { Injectable, inject } from '@angular/core';
import {
  PortfolioProfile,
  ProjectItem,
  ContactMessage,
  SkillCategory,
  ServiceOffering,
  ExperienceItem,
  EducationItem,
} from '../models/portfolio.models';
import { FirestoreService } from './firestore.service';

export const DEFAULT_PROFILE: PortfolioProfile = {
  brandName: 'Vibecoder',
  fullName: 'Muhammad Hamza Naeem',
  roleTitle: 'Full Stack Developer | Flutter Developer | Angular Developer | Firebase Developer',
  tagline:
    'Building reliable cross-platform mobile apps, modern Angular web applications, and secure Firebase & REST API backends.',
  bio:
    'Results-driven Full Stack Developer with hands-on experience building scalable mobile and web applications using Flutter, Angular, Laravel, and Firebase. I focus on clean architecture, secure REST API integration, database optimization, and delivering responsive, production-ready user experiences.',
  location: 'Gujrat, Pakistan',
  timezone: 'Pakistan Standard Time (GMT+5)',
  email: 'hamynaeem2@gmail.com',
  phone: '+92 303 6089020',
  whatsappNumber: '923036089020',
  githubUrl: 'https://github.com/hamynaeem',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-hamza-naeem-58a273336/',
  availability: 'Available for freelance projects & full-time roles',
};

/**
 * Real projects derived strictly from the existing resume & repository.
 * No invented projects or fake URLs. Additional projects can be added via the Admin Dashboard.
 */
export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    summary: 'Full stack e-commerce platform built with Flutter, Angular, and Laravel.',
    description:
      'A multi-client e-commerce solution developed during tenure at Pak Peregrine. Combines a cross-platform Flutter mobile shopping app, an Angular web interface, and a secure Laravel REST API backend with optimized MySQL database queries.',
    technologies: ['Flutter', 'Dart', 'Angular', 'TypeScript', 'Laravel', 'REST API', 'MySQL'],
    category: 'Full Stack',
    imageUrl: 'assets/image/s1.jpg',
    featured: true,
    year: '2023 – 2025',
    order: 1,
    highlights: [
      'Cross-platform mobile storefront built with Flutter',
      'Dynamic web frontend & management views built with Angular',
      'Secure REST API integration with Laravel backend',
      'Optimized MySQL queries for reliable performance',
    ],
  },
  {
    id: 'restaurant-management-system',
    title: 'Restaurant Management System',
    summary: 'Integrated Flutter apps, Angular admin dashboards, and Laravel APIs for restaurant operations.',
    description:
      'An end-to-end restaurant management platform developed at Pak Peregrine featuring Flutter mobile applications, Angular operational dashboards, and Laravel backend REST APIs supporting day-to-day workflows across the full development lifecycle.',
    technologies: ['Flutter', 'Dart', 'Angular', 'TypeScript', 'Laravel', 'REST API', 'MySQL'],
    category: 'Full Stack',
    imageUrl: 'assets/image/s2.jpg',
    featured: true,
    year: '2023 – 2025',
    order: 2,
    highlights: [
      'Mobile apps for responsive restaurant workflows using Flutter',
      'Web admin dashboard built with Angular for management & tracking',
      'REST API layer built with Laravel connecting mobile and web clients',
      'Full lifecycle delivery: planning, development, testing, and deployment',
    ],
  },
  {
    id: 'vibecoder-portfolio',
    title: 'Vibecoder Portfolio Platform',
    summary: 'Modern Angular 21 personal developer portfolio with Firebase Auth, Firestore & protected Admin Dashboard.',
    description:
      'Personal developer portfolio built with Angular 21 standalone components, Bootstrap 5, responsive dark/light glassmorphism theming, SEO metadata, print-ready resume, Firestore contact message storage, and a protected Firebase-backed admin dashboard.',
    technologies: ['Angular 21', 'TypeScript', 'Bootstrap 5', 'Firebase', 'Firestore', 'HTML & CSS'],
    category: 'Web',
    imageUrl: 'assets/image/s3.jpg',
    githubUrl: 'https://github.com/hamynaeem',
    featured: true,
    year: '2025 – 2026',
    order: 3,
    highlights: [
      'Responsive dark and light glassmorphism design system',
      'Firebase Authentication & Firestore integration for messages and projects',
      'Role-protected Admin Dashboard with CRUD project management',
      'SEO metadata, Open Graph tags, sitemap.xml, robots.txt & print-ready CV',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Mobile Development',
    subtitle: 'Cross-platform Android & iOS applications',
    icon: 'fa-solid fa-mobile-screen-button',
    skills: [
      {
        name: 'Flutter Development',
        level: 90,
        note: 'Cross-platform mobile apps, responsive UI, clean state handling',
        icon: 'fa-solid fa-layer-group',
      },
      {
        name: 'Dart',
        level: 88,
        note: 'Strongly typed application logic, async streams, and API integration',
        icon: 'fa-solid fa-code',
      },
    ],
  },
  {
    title: 'Web & Frontend Development',
    subtitle: 'Modern SPAs, responsive layouts, and UI engineering',
    icon: 'fa-solid fa-globe',
    skills: [
      {
        name: 'Angular',
        level: 90,
        note: 'Standalone components, routing, guards, reactive forms, Angular 21',
        icon: 'fa-brands fa-angular',
      },
      {
        name: 'TypeScript',
        level: 86,
        note: 'Strict typing, interfaces, modular architecture',
        icon: 'fa-solid fa-file-code',
      },
      {
        name: 'JavaScript',
        level: 85,
        note: 'Modern ES6+, async/await, DOM & browser APIs',
        icon: 'fa-brands fa-js',
      },
      {
        name: 'HTML and CSS',
        level: 92,
        note: 'Semantic HTML5, CSS3, Flexbox, Grid, Bootstrap 5, responsive theming',
        icon: 'fa-brands fa-html5',
      },
    ],
  },
  {
    title: 'Backend, Cloud & APIs',
    subtitle: 'Scalable cloud services and secure integrations',
    icon: 'fa-solid fa-cloud',
    skills: [
      {
        name: 'Firebase',
        level: 88,
        note: 'Authentication, Cloud Firestore, Hosting, Analytics, Security Rules',
        icon: 'fa-solid fa-fire',
      },
      {
        name: 'Cloudflare',
        level: 74,
        note: 'Edge hosting, DNS, security, and modern web deployment',
        icon: 'fa-solid fa-shield-halved',
      },
      {
        name: 'REST APIs',
        level: 88,
        note: 'Laravel API design & integration, JSON serialization, error handling',
        icon: 'fa-solid fa-plug',
      },
    ],
  },
  {
    title: 'Databases & Tooling',
    subtitle: 'Data persistence, optimization, and version control',
    icon: 'fa-solid fa-database',
    skills: [
      {
        name: 'SQLite',
        level: 80,
        note: 'Local structured storage and offline-capable mobile data patterns',
        icon: 'fa-solid fa-table',
      },
      {
        name: 'Git and GitHub',
        level: 86,
        note: 'Branching workflows, pull requests, code reviews, repository management',
        icon: 'fa-brands fa-github',
      },
    ],
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    title: 'Flutter App Development',
    description:
      'Cross-platform mobile apps engineered from a single Dart codebase with smooth performance and cohesive UI.',
    icon: 'fa-solid fa-mobile-screen-button',
    highlights: ['Android & iOS builds', 'Responsive widget layouts', 'REST API & Firebase sync'],
    routeLink: '/flutter',
    routeLabel: 'Explore Flutter',
  },
  {
    title: 'Android Application Development',
    description:
      'Reliable, Play Store–ready Android applications designed for everyday usability, speed, and maintainability.',
    icon: 'fa-brands fa-android',
    highlights: ['Performance optimization', 'Local storage with SQLite', 'Clean architecture'],
    routeLink: '/flutter',
    routeLabel: 'Learn more',
  },
  {
    title: 'Web Application Development',
    description:
      'Responsive, fast, and SEO-friendly web applications crafted for desktop, tablet, and mobile browsers.',
    icon: 'fa-solid fa-globe',
    highlights: ['Mobile-first layouts', 'Accessible semantic HTML', 'Modern deployment workflows'],
    routeLink: '/website',
    routeLabel: 'Explore Web',
  },
  {
    title: 'Angular Development',
    description:
      'Maintainable single-page applications built with Angular 21, TypeScript, reactive forms, and modular architecture.',
    icon: 'fa-brands fa-angular',
    highlights: ['Standalone components', 'Protected routes & dashboards', 'State & service design'],
    routeLink: '/website',
    routeLabel: 'Explore Angular',
  },
  {
    title: 'Firebase Integration',
    description:
      'End-to-end Firebase setup including Authentication, Cloud Firestore, Analytics, Hosting, and hardened security rules.',
    icon: 'fa-solid fa-fire',
    highlights: ['Auth & role-based access', 'Firestore data modeling', 'Secure rule configuration'],
  },
  {
    title: 'API Integration',
    description:
      'Seamless connection between Flutter/Angular frontends and secure REST API backends (including Laravel).',
    icon: 'fa-solid fa-plug',
    highlights: ['JSON & auth interceptors', 'Graceful error handling', 'Loading & retry states'],
  },
  {
    title: 'Database Integration',
    description:
      'Structured data modeling and query optimization across Cloud Firestore, SQLite, and MySQL.',
    icon: 'fa-solid fa-database',
    highlights: ['Firestore collections', 'SQLite local persistence', 'MySQL query optimization'],
  },
  {
    title: 'UI/UX Implementation',
    description:
      'Clean, modern interfaces with subtle glassmorphism, dark/light theming, smooth transitions, and accessibility.',
    icon: 'fa-solid fa-pen-ruler',
    highlights: ['Responsive design systems', 'Dark & light modes', 'Keyboard & screen-reader friendly'],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    company: 'Pak Peregrine',
    role: 'Full Stack Developer',
    period: 'Dec 2022 – May 2025',
    location: 'Pakistan',
    summary:
      'Worked across the complete software development lifecycle to build and maintain production web and mobile platforms.',
    achievements: [
      'Developed cross-platform mobile applications using Flutter with optimized UI/UX.',
      'Built dynamic single-page web applications using Angular and AngularJS.',
      'Designed and developed secure REST APIs using Laravel.',
      'Integrated Flutter and Angular frontends with Laravel backend services.',
      'Optimized MySQL queries and backend performance for high-traffic systems.',
      'Collaborated across planning, development, testing, and deployment phases.',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: 'Bachelor of Science in Information Technology (BS-IT)',
    institution: 'GC University Faisalabad',
    period: '2020 – 2024',
    location: 'Faisalabad, Pakistan',
  },
  {
    degree: 'Intermediate in Computer Science (ICS)',
    institution: 'Superior College Mandi-Bahauddin',
    period: '2018 – 2020',
    location: 'Mandi-Bahauddin, Pakistan',
  },
];

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly firestoreService = inject(FirestoreService);

  private readonly projectsCollection = 'projects';
  private readonly messagesCollection = 'contactMessages';
  private readonly profileCollection = 'portfolioInfo';
  private readonly profileDocId = 'main';

  /**
   * Loads portfolio profile from Firestore if available; gracefully falls back to DEFAULT_PROFILE.
   */
  async getProfile(): Promise<PortfolioProfile> {
    try {
      const doc = await this.firestoreService.getDocument(this.profileCollection, this.profileDocId);
      if (doc) {
        return { ...DEFAULT_PROFILE, ...doc };
      }
    } catch {
      // Fallback to verified local profile data
    }
    return DEFAULT_PROFILE;
  }

  async saveProfile(profile: Partial<PortfolioProfile>): Promise<{ success: boolean; error?: any }> {
    return this.firestoreService.setDocument(this.profileCollection, this.profileDocId, profile, true);
  }

  /**
   * Loads projects from Firestore. Falls back to verified resume projects when collection is empty or unavailable.
   */
  async getProjects(includeFallback = true): Promise<{ items: ProjectItem[]; fromFirestore: boolean }> {
    try {
      const docs = await this.firestoreService.getCollection(this.projectsCollection, 'order', 'asc');
      if (docs.length > 0) {
        return { items: docs as ProjectItem[], fromFirestore: true };
      }
      // Also try unsorted in case documents were created without `order` field
      const unsorted = await this.firestoreService.getCollection(this.projectsCollection);
      if (unsorted.length > 0) {
        return { items: unsorted as ProjectItem[], fromFirestore: true };
      }
    } catch {
      // Fall through cleanly
    }
    return { items: includeFallback ? DEFAULT_PROJECTS : [], fromFirestore: false };
  }

  async addProject(project: Omit<ProjectItem, 'id'>): Promise<{ success: boolean; id?: string; error?: any }> {
    return this.firestoreService.addDocument(this.projectsCollection, {
      ...project,
      technologies: project.technologies.filter(Boolean),
      highlights: (project.highlights || []).filter(Boolean),
    });
  }

  async updateProject(id: string, updates: Partial<ProjectItem>): Promise<{ success: boolean; error?: any }> {
    return this.firestoreService.updateDocument(this.projectsCollection, id, updates);
  }

  async deleteProject(id: string): Promise<{ success: boolean; error?: any }> {
    return this.firestoreService.deleteDocument(this.projectsCollection, id);
  }

  /**
   * Stores a contact message in Firestore (`contactMessages`).
   */
  async submitContactMessage(
    payload: Omit<ContactMessage, 'id' | 'read' | 'createdAt'>
  ): Promise<{ success: boolean; id?: string; error?: any }> {
    return this.firestoreService.addDocument(this.messagesCollection, {
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      subject: payload.subject.trim(),
      message: payload.message.trim(),
      read: false,
    });
  }

  /**
   * Admin-only: fetch contact messages ordered newest first.
   */
  async getContactMessages(): Promise<ContactMessage[]> {
    const items = await this.firestoreService.getCollection(this.messagesCollection, 'createdAt', 'desc');
    return items as ContactMessage[];
  }

  async markMessageRead(id: string, read: boolean): Promise<{ success: boolean; error?: any }> {
    return this.firestoreService.updateDocument(this.messagesCollection, id, { read });
  }

  async deleteMessage(id: string): Promise<{ success: boolean; error?: any }> {
    return this.firestoreService.deleteDocument(this.messagesCollection, id);
  }
}
