import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectItem } from '../models/portfolio.models';
import { PortfolioService } from '../services/portfolio.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  private readonly seo = inject(SeoService);

  readonly loading = signal(true);
  readonly projects = signal<ProjectItem[]>([]);
  readonly activeCategory = signal<'All' | 'Full Stack' | 'Web' | 'Mobile' | 'Other'>('All');
  readonly selectedProject = signal<ProjectItem | null>(null);
  readonly fromFirestore = signal(false);

  readonly categories: Array<'All' | 'Full Stack' | 'Web' | 'Mobile' | 'Other'> = [
    'All',
    'Full Stack',
    'Web',
    'Mobile',
    'Other',
  ];

  readonly filteredProjects = computed(() => {
    const category = this.activeCategory();
    const list = this.projects();
    if (category === 'All') {
      return list;
    }
    return list.filter((item) => item.category === category);
  });

  async ngOnInit(): Promise<void> {
    this.seo.update(
      'Projects Portfolio',
      'Explore mobile, web, and full stack projects developed by Muhammad Hamza Naeem using Flutter, Angular, Firebase, and REST APIs.'
    );
    await this.loadProjects();
  }

  async loadProjects(): Promise<void> {
    this.loading.set(true);
    try {
      const result = await this.portfolioService.getProjects(true);
      this.projects.set(result.items);
      this.fromFirestore.set(result.fromFirestore);
    } finally {
      this.loading.set(false);
    }
  }

  setCategory(category: 'All' | 'Full Stack' | 'Web' | 'Mobile' | 'Other'): void {
    this.activeCategory.set(category);
  }

  openDetails(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  closeDetails(): void {
    this.selectedProject.set(null);
  }
}
