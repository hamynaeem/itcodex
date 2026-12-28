import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PortfolioService,
  SKILL_CATEGORIES,
} from '../services/portfolio.service';
import { SeoService } from '../services/seo.service';
import { NotificationService } from '../services/notification.service';
import { PortfolioProfile, ProjectItem } from '../models/portfolio.models';

@Component({
  selector: 'app-resume',
  imports: [CommonModule, RouterLink],
  templateUrl: './resume.html',
  styleUrl: './resume.css',
})
export class Resume implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  private readonly seo = inject(SeoService);
  private readonly notifications = inject(NotificationService);

  readonly profile = signal<PortfolioProfile>(DEFAULT_PROFILE);
  readonly projects = signal<ProjectItem[]>(DEFAULT_PROJECTS);
  readonly experience = EXPERIENCE_ITEMS;
  readonly education = EDUCATION_ITEMS;
  readonly skillCategories = SKILL_CATEGORIES;

  readonly languages = [
    { name: 'English', level: 85, label: 'Professional' },
    { name: 'Urdu', level: 100, label: 'Native' },
  ];

  readonly interests = [
    'Coding Projects',
    'Reading Tech Blogs',
    'Gaming',
    'Photography',
  ];

  readonly isPreparingPdf = signal(false);

  async ngOnInit(): Promise<void> {
    this.seo.update(
      'Resume / CV — Muhammad Hamza Naeem',
      'Curriculum Vitae of Muhammad Hamza Naeem — Full Stack Developer specializing in Flutter, Angular, TypeScript, Firebase, and REST APIs.'
    );

    const [profileData, projectsResult] = await Promise.all([
      this.portfolioService.getProfile(),
      this.portfolioService.getProjects(true),
    ]);
    this.profile.set(profileData);
    this.projects.set(projectsResult.items);
  }

  downloadPdf(): void {
    this.isPreparingPdf.set(true);
    const originalTitle = document.title;
    document.title = 'Muhammad_Hamza_Naeem_Resume';

    this.notifications.info(
      'Print / Save as PDF',
      'Choose "Save as PDF" as the destination in the print dialog.'
    );

    setTimeout(() => {
      window.print();
      setTimeout(() => {
        document.title = originalTitle;
        this.isPreparingPdf.set(false);
      }, 300);
    }, 150);
  }
}
