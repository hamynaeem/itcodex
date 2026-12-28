import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  DEFAULT_PROFILE,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PortfolioService,
} from '../services/portfolio.service';
import { SeoService } from '../services/seo.service';
import { PortfolioProfile } from '../models/portfolio.models';

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  private readonly seo = inject(SeoService);

  readonly profile = signal<PortfolioProfile>(DEFAULT_PROFILE);
  readonly experience = EXPERIENCE_ITEMS;
  readonly education = EDUCATION_ITEMS;

  readonly highlights = [
    {
      title: 'Cross-Platform Mobile',
      description: 'Building clean, responsive Android and iOS apps with Flutter and Dart.',
      icon: 'fa-solid fa-mobile-screen-button',
    },
    {
      title: 'Modern Angular Frontends',
      description: 'Structuring maintainable single-page apps with Angular, TypeScript, and Bootstrap 5.',
      icon: 'fa-brands fa-angular',
    },
    {
      title: 'Firebase & REST APIs',
      description: 'Integrating authentication, Firestore, SQLite, MySQL, and Laravel REST backends.',
      icon: 'fa-solid fa-server',
    },
    {
      title: 'End-to-End Ownership',
      description: 'Experienced across planning, UI implementation, API integration, testing, and deployment.',
      icon: 'fa-solid fa-diagram-project',
    },
  ];

  readonly interests = [
    { label: 'Coding Projects', icon: 'fa-solid fa-code' },
    { label: 'Reading Tech Blogs', icon: 'fa-solid fa-book-open' },
    { label: 'Gaming', icon: 'fa-solid fa-gamepad' },
    { label: 'Photography', icon: 'fa-solid fa-camera' },
  ];

  async ngOnInit(): Promise<void> {
    this.seo.update(
      'About Muhammad Hamza Naeem',
      'Learn about Muhammad Hamza Naeem (Vibecoder) — biography, development journey, education, experience, and career goals.'
    );
    const profileData = await this.portfolioService.getProfile();
    this.profile.set(profileData);
  }
}
