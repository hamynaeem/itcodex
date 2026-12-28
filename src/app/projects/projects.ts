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
  readonly searchQuery = signal('');
  readonly selectedProject = signal<ProjectItem | null>(null);
  readonly fromFirestore = signal(false);

  readonly categories: Array<'All' | 'Full Stack' | 'Web' | 'Mobile' | 'Other'> = [
    'All',
    'Full Stack',
    'Mobile',
    'Web',
    'Other',
  ];

  readonly categoryCounts = computed(() => {
    const list = this.projects();
    return {
      All: list.length,
      'Full Stack': list.filter((p) => p.category === 'Full Stack').length,
      Mobile: list.filter((p) => p.category === 'Mobile').length,
      Web: list.filter((p) => p.category === 'Web').length,
      Other: list.filter((p) => p.category === 'Other').length,
    } as Record<string, number>;
  });

  readonly filteredProjects = computed(() => {
    const category = this.activeCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.projects().filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.technologies.some((t) => t.toLowerCase().includes(query))
      );
    });
  });

  async ngOnInit(): Promise<void> {
    this.seo.update(
      'GitHub Projects Portfolio',
      'Explore all 22 public GitHub projects by Muhammad Hamza Naeem (hamynaeem) spanning Flutter, Angular, TypeScript, Firebase, PHP, and Python.'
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

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value || '';
    this.searchQuery.set(value);
  }

  clearSearch(): void {
    this.searchQuery.set('');
  }

  openDetails(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  closeDetails(): void {
    this.selectedProject.set(null);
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
