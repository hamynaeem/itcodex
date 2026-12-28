import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  DEFAULT_PROFILE,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PortfolioService,
  SERVICE_OFFERINGS,
  SKILL_CATEGORIES,
} from '../services/portfolio.service';
import { SeoService } from '../services/seo.service';
import { PortfolioProfile, ProjectItem } from '../models/portfolio.models';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  private readonly seo = inject(SeoService);

  readonly profile = signal<PortfolioProfile>(DEFAULT_PROFILE);
  readonly featuredProjects = signal<ProjectItem[]>([]);
  readonly totalProjectsCount = signal(0);
  readonly skillCategories = SKILL_CATEGORIES;
  readonly services = SERVICE_OFFERINGS.slice(0, 6);
  readonly experience = EXPERIENCE_ITEMS;
  readonly education = EDUCATION_ITEMS;

  async ngOnInit(): Promise<void> {
    this.seo.update(
      'Vibecoder | Muhammad Hamza Naeem — Full Stack Developer',
      'Personal developer portfolio of Muhammad Hamza Naeem — Full Stack, Flutter, Angular, and Firebase Developer.'
    );

    const [profileData, projectsResult] = await Promise.all([
      this.portfolioService.getProfile(),
      this.portfolioService.getProjects(true),
    ]);

    this.profile.set(profileData);
    this.totalProjectsCount.set(projectsResult.items.length);
    const featured = projectsResult.items.filter((p) => p.featured);
    this.featuredProjects.set((featured.length ? featured : projectsResult.items).slice(0, 3));
  }

  getCategoryIcon(category: ProjectItem['category']): string {
    switch (category) {
      case 'Mobile':
        return 'fa-solid fa-mobile-screen-button';
      case 'Web':
        return 'fa-solid fa-globe';
      case 'Full Stack':
        return 'fa-solid fa-layer-group';
      default:
        return 'fa-solid fa-code';
    }
  }

  getCoverClass(category: ProjectItem['category']): string {
    switch (category) {
      case 'Mobile':
        return 'vc-cover-mobile';
      case 'Web':
        return 'vc-cover-web';
      case 'Full Stack':
        return 'vc-cover-fullstack';
      default:
        return 'vc-cover-other';
    }
  }
}
