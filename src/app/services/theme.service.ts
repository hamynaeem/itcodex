import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type ThemeMode = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'vibecoder-theme';

  readonly theme = signal<ThemeMode>('dark');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const current = document.documentElement.getAttribute('data-theme');
      const initial: ThemeMode = current === 'light' || current === 'dark' ? current : 'dark';
      this.applyTheme(initial, false);
    }
  }

  toggleTheme(): void {
    const next: ThemeMode = this.theme() === 'dark' ? 'light' : 'dark';
    this.applyTheme(next, true);
  }

  setTheme(mode: ThemeMode): void {
    this.applyTheme(mode, true);
  }

  private applyTheme(mode: ThemeMode, persist: boolean): void {
    this.theme.set(mode);
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    document.documentElement.setAttribute('data-theme', mode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'dark' ? '#0b1120' : '#f8fafc');
    }
    if (persist) {
      try {
        localStorage.setItem(this.storageKey, mode);
      } catch {
        // Ignore storage errors (e.g. private browsing)
      }
    }
  }
}
