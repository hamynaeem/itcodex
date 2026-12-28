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
 * Real public GitHub repositories from https://github.com/hamynaeem
 * Verified directly via GitHub CLI. Private & empty repositories are excluded.
 * Additional projects or overrides can be managed via the Admin Dashboard in Firestore.
 */
export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'sw-billing',
    title: 'SW Billing',
    summary: 'Cement Trading, Transport & Accounting Billing Software built with Angular 21 and Firebase.',
    description:
      'A full-featured billing, cement trading, transport logistics, and accounting management web application powered by Angular 21, TypeScript, and Firebase.',
    technologies: ['Angular 21', 'TypeScript', 'Firebase', 'Accounting'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/hamynaeem/sw-billing',
    featured: true,
    year: '2026',
    order: 1,
    highlights: [
      'Built with Angular 21 and Firebase',
      'Covers cement trading, transport, and accounting billing workflows',
      'Public repository on GitHub (hamynaeem/sw-billing)',
    ],
  },
  {
    id: 'medibook',
    title: 'MediBook',
    summary: 'Flutter & Dart mobile application for medical booking workflows.',
    description:
      'Cross-platform mobile application built with Flutter and Dart in the hamynaeem GitHub portfolio.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/medibook',
    featured: true,
    year: '2026',
    order: 2,
    highlights: [
      'Developed with Flutter & Dart',
      'Public repository on GitHub (hamynaeem/medibook)',
    ],
  },
  {
    id: 'private-vaultx',
    title: 'Private VaultX',
    summary: 'TypeScript web application deployed live on Vercel.',
    description:
      'Modern TypeScript web application hosted live on Vercel (xvalut.vercel.app) with source available on GitHub.',
    technologies: ['TypeScript', 'Web', 'Vercel'],
    category: 'Web',
    githubUrl: 'https://github.com/hamynaeem/private-VaultX',
    liveUrl: 'https://xvalut.vercel.app',
    featured: true,
    year: '2026',
    order: 3,
    highlights: [
      'Live deployment available at xvalut.vercel.app',
      'Built with TypeScript',
      'Public repository on GitHub (hamynaeem/private-VaultX)',
    ],
  },
  {
    id: 'track-pro',
    title: 'Track Pro',
    summary: 'Cross-platform tracking mobile application built with Flutter and Dart.',
    description:
      'A Flutter & Dart tracking application published in the hamynaeem GitHub portfolio.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/track_pro',
    featured: false,
    year: '2026',
    order: 4,
    highlights: ['Built with Flutter & Dart', 'Public repository on GitHub (hamynaeem/track_pro)'],
  },
  {
    id: 'ang-pharmacy',
    title: 'Angular Pharmacy',
    summary: 'Pharmacy management web application built with Angular and TypeScript.',
    description:
      'Web-based pharmacy management application built with Angular and TypeScript.',
    technologies: ['Angular', 'TypeScript', 'Web'],
    category: 'Web',
    githubUrl: 'https://github.com/hamynaeem/ang-pharmacy',
    featured: false,
    year: '2026',
    order: 5,
    highlights: ['Built with Angular & TypeScript', 'Public repository on GitHub (hamynaeem/ang-pharmacy)'],
  },
  {
    id: 'renta-car',
    title: 'RentA Car',
    summary: 'Car rental web application built with TypeScript.',
    description:
      'A TypeScript web application for car rental management and booking workflows.',
    technologies: ['TypeScript', 'Web'],
    category: 'Web',
    githubUrl: 'https://github.com/hamynaeem/RentA-Car',
    featured: false,
    year: '2026',
    order: 6,
    highlights: ['Built with TypeScript', 'Public repository on GitHub (hamynaeem/RentA-Car)'],
  },
  {
    id: 'restaurant-management',
    title: 'Restaurant Management System',
    summary: 'Web dashboard and management application for restaurant operations built with TypeScript.',
    description:
      'Restaurant operations and management web application built with TypeScript.',
    technologies: ['TypeScript', 'Angular', 'REST API'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/hamynaeem/restaurant-management',
    featured: false,
    year: '2026',
    order: 7,
    highlights: ['Built with TypeScript', 'Public repository on GitHub (hamynaeem/restaurant-management)'],
  },
  {
    id: 'dineclubs',
    title: 'DineClubs',
    summary: 'Dining & restaurant backend/web platform built with PHP.',
    description:
      'A PHP-powered dining platform repository available on GitHub.',
    technologies: ['PHP', 'Web', 'Backend'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/hamynaeem/DineCLubs',
    featured: false,
    year: '2026',
    order: 8,
    highlights: ['Built with PHP', 'Public repository on GitHub (hamynaeem/DineCLubs)'],
  },
  {
    id: 'e-commerece',
    title: 'E-Commerce Platform',
    summary: 'E-commerce storefront and web application styled with modern CSS.',
    description:
      'An e-commerce web project published in the hamynaeem GitHub portfolio.',
    technologies: ['HTML & CSS', 'Web', 'E-Commerce'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/hamynaeem/e-commerece',
    featured: false,
    year: '2026',
    order: 9,
    highlights: ['Public repository on GitHub (hamynaeem/e-commerece)'],
  },
  {
    id: 'angular-alghani-trader',
    title: 'Al-Ghani Trader',
    summary: 'Business trading web application built with Angular and TypeScript.',
    description:
      'An Angular and TypeScript web application tailored for trading business operations.',
    technologies: ['Angular', 'TypeScript', 'Web'],
    category: 'Web',
    githubUrl: 'https://github.com/hamynaeem/angular-alghani-trader',
    featured: false,
    year: '2026',
    order: 10,
    highlights: ['Built with Angular & TypeScript', 'Public repository on GitHub (hamynaeem/angular-alghani-trader)'],
  },
  {
    id: 'angular-cementagency',
    title: 'Angular Cement Agency',
    summary: 'Cement agency management platform built with Angular and PHP backend.',
    description:
      'A full stack agency management project combining an Angular frontend with a PHP backend.',
    technologies: ['Angular', 'PHP', 'REST API'],
    category: 'Full Stack',
    githubUrl: 'https://github.com/hamynaeem/Angular-CementAgency',
    featured: false,
    year: '2026',
    order: 11,
    highlights: ['Angular frontend with PHP backend', 'Public repository on GitHub (hamynaeem/Angular-CementAgency)'],
  },
  {
    id: 'daily-updates',
    title: 'Daily Updates',
    summary: 'Mobile application built with Flutter and Dart.',
    description:
      'A Flutter & Dart mobile app for daily updates and tracking.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/daily_updates',
    featured: false,
    year: '2026',
    order: 12,
    highlights: ['Built with Flutter & Dart', 'Public repository on GitHub (hamynaeem/daily_updates)'],
  },
  {
    id: 'mobistacks',
    title: 'MobiStacks',
    summary: 'Cross-platform mobile application built with Flutter and Dart.',
    description:
      'A Flutter & Dart mobile application published on GitHub.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/mobistacks',
    featured: false,
    year: '2026',
    order: 13,
    highlights: ['Built with Flutter & Dart', 'Public repository on GitHub (hamynaeem/mobistacks)'],
  },
  {
    id: 'cafe-bite',
    title: 'Cafe Bite',
    summary: 'Cafe ordering and menu mobile app built with Flutter and Dart.',
    description:
      'A cross-platform cafe mobile application developed with Flutter and Dart.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/cafe_bite',
    featured: false,
    year: '2026',
    order: 14,
    highlights: ['Built with Flutter & Dart', 'Public repository on GitHub (hamynaeem/cafe_bite)'],
  },
  {
    id: 'attendance-management-system',
    title: 'Attendance Management System',
    summary: 'Flutter mobile application for managing attendance records (1★ on GitHub).',
    description:
      'An attendance tracking and management mobile app built with Flutter and Dart.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/Attendence_Mangement_System-master',
    featured: false,
    year: '2026',
    order: 15,
    highlights: ['Built with Flutter & Dart', 'Starred repository on GitHub'],
  },
  {
    id: 'fastbite',
    title: 'FastBite',
    summary: 'Python-based food ordering backend/service application.',
    description:
      'A Python project published in the hamynaeem GitHub portfolio.',
    technologies: ['Python', 'Backend'],
    category: 'Other',
    githubUrl: 'https://github.com/hamynaeem/fastbite',
    featured: false,
    year: '2026',
    order: 16,
    highlights: ['Built with Python', 'Public repository on GitHub (hamynaeem/fastbite)'],
  },
  {
    id: 'matrix-accounts',
    title: 'Matrix Accounts',
    summary: 'Accounting mobile application built with Flutter and Dart (1★ on GitHub).',
    description:
      'A Flutter & Dart accounting application published on GitHub.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/matrix_accounts',
    featured: false,
    year: '2025 – 2026',
    order: 17,
    highlights: ['Built with Flutter & Dart', 'Starred repository on GitHub'],
  },
  {
    id: 'note-app',
    title: 'Note App',
    summary: 'Note-taking mobile application built with Flutter and Dart.',
    description:
      'A lightweight mobile note-taking app developed with Flutter and Dart.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/Note-App',
    featured: false,
    year: '2026',
    order: 18,
    highlights: ['Built with Flutter & Dart', 'Public repository on GitHub (hamynaeem/Note-App)'],
  },
  {
    id: 'recipi',
    title: 'Recipi',
    summary: 'Recipe browsing mobile app built with Flutter and Dart.',
    description:
      'A cross-platform recipe application built with Flutter and Dart.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/Recipi',
    featured: false,
    year: '2026',
    order: 19,
    highlights: ['Built with Flutter & Dart', 'Public repository on GitHub (hamynaeem/Recipi)'],
  },
  {
    id: 'expenses-tracker-app',
    title: 'Expenses Tracker App',
    summary: 'Personal expense tracking mobile app built with Flutter and Dart.',
    description:
      'A mobile application for tracking daily expenses using Flutter and Dart.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/Expenses_tracker_App',
    featured: false,
    year: '2026',
    order: 20,
    highlights: ['Built with Flutter & Dart', 'Public repository on GitHub (hamynaeem/Expenses_tracker_App)'],
  },
  {
    id: 'itcodex-portfolio',
    title: 'Vibecoder Portfolio (itcodex)',
    summary: 'Personal developer portfolio built with Angular 21, TypeScript, Bootstrap 5, and Firebase.',
    description:
      'Modern Angular 21 portfolio with dark/light glassmorphism theming, SEO metadata, print-ready CV, Firestore contact storage, and a protected Admin Dashboard.',
    technologies: ['Angular 21', 'TypeScript', 'Bootstrap 5', 'Firebase', 'Firestore'],
    category: 'Web',
    githubUrl: 'https://github.com/hamynaeem/itcodex',
    featured: false,
    year: '2025 – 2026',
    order: 21,
    highlights: [
      'Responsive dark & light glassmorphism design system',
      'Firebase Auth, Firestore & role-protected Admin Dashboard',
      'SEO metadata, Open Graph, sitemap.xml & print-ready CV',
    ],
  },
  {
    id: 'flutter-showbiz-hub',
    title: 'Showbiz Hub',
    summary: 'Flutter mobile application published in the hamynaeem GitHub portfolio.',
    description:
      'A cross-platform mobile application built with Flutter and Dart.',
    technologies: ['Flutter', 'Dart', 'Mobile'],
    category: 'Mobile',
    githubUrl: 'https://github.com/hamynaeem/flutter-showbiz_hub',
    featured: false,
    year: '2025',
    order: 22,
    highlights: ['Built with Flutter & Dart', 'Public repository on GitHub (hamynaeem/flutter-showbiz_hub)'],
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
