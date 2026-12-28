import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectItem } from '../models/portfolio.models';
import { PortfolioService } from '../services/portfolio.service';
import { GithubApkRelease, GithubReleasesService } from '../services/github-releases.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  private readonly githubReleases = inject(GithubReleasesService);
  private readonly seo = inject(SeoService);

  readonly loading = signal(true);
  readonly apkLoading = signal(true);
  readonly apkRateLimited = signal(false);
  readonly apkReleases = signal<GithubApkRelease[]>([]);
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
      'GitHub Projects & APK Releases',
      'Explore all 22 public GitHub projects and downloadable Android APK releases by Muhammad Hamza Naeem (hamynaeem).'
    );
    await Promise.all([this.loadProjects(), this.loadApkReleases(false)]);
  }

  async loadApkReleases(forceRefresh = false): Promise<void> {
    this.apkLoading.set(true);
    this.apkRateLimited.set(false);
    try {
      const result = await this.githubReleases.getApkReleases(forceRefresh);
      this.apkReleases.set(result.items);
      this.apkRateLimited.set(result.rateLimited);

      // Automatically link detected APK releases to matching project cards
      if (result.items.length > 0) {
        this.projects.update((list) =>
          list.map((project) => {
            if (project.apkUrl || !project.githubUrl) return project;
            const match = result.items.find(
              (rel) => project.githubUrl!.toLowerCase().endsWith('/' + rel.repoName.toLowerCase())
            );
            return match ? { ...project, apkUrl: match.downloadUrl } : project;
          })
        );
      }
    } finally {
      this.apkLoading.set(false);
    }
  }

  formatReleaseDate(iso: string): string {
    if (!iso) return '—';
    const d = new Date(iso);
    return isNaN(d.getTime()) ? '—' : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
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
