import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { NotificationComponent } from './components/notification.component';
import { AuthService } from './services/auth.service';
import { NotificationService } from './services/notification.service';
import { ThemeService } from './services/theme.service';
import { DEFAULT_PROFILE } from './services/portfolio.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, RouterLink, RouterLinkActive, NotificationComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  private readonly authService = inject(AuthService);
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);
  readonly themeService = inject(ThemeService);

  readonly profile = DEFAULT_PROFILE;
  readonly currentYear = new Date().getFullYear();

  readonly isMobileMenuOpen = signal(false);
  readonly isAccountMenuOpen = signal(false);
  readonly showFooter = signal(true);

  readonly user$ = this.authService.user$;
  readonly isAuthenticated$ = this.authService.isAuthenticated();
  readonly isAdmin$ = this.authService.isAdmin$();

  readonly navLinks = [
    { label: 'Home', path: '/home' },
    { label: 'About', path: '/about' },
    { label: 'Skills', path: '/skills' },
    { label: 'Projects', path: '/projects' },
    { label: 'Services', path: '/services' },
    { label: 'Resume', path: '/resume' },
    { label: 'Contact', path: '/contact' },
  ];

  private routerSub?: Subscription;

  ngOnInit(): void {
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        const url = event.urlAfterRedirects || event.url;
        this.showFooter.set(!url.startsWith('/login') && !url.startsWith('/admin'));
        this.isMobileMenuOpen.set(false);
        this.isAccountMenuOpen.set(false);
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  toggleAccountMenu(): void {
    this.isAccountMenuOpen.update((open) => !open);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  async logout(): Promise<void> {
    this.isAccountMenuOpen.set(false);
    this.isMobileMenuOpen.set(false);
    const result = await this.authService.signOutUser();
    if (result.success) {
      this.notificationService.success('Signed Out', 'You have been signed out safely.');
      await this.router.navigate(['/home']);
    } else {
      this.notificationService.error('Sign Out Failed', result.message);
    }
  }
}
