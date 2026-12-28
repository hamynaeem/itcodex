import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-user',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly showPassword = signal(false);

  readonly loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  ngOnInit(): void {
    this.seo.update('Admin Login', 'Authorized administrator sign-in for Vibecoder.');
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((v) => !v);
  }

  async onSubmit(): Promise<void> {
    this.errorMessage.set(null);

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const { email, password } = this.loginForm.value;

    try {
      const result = await this.authService.signIn(email, password);
      if (!result.success || !result.user) {
        this.errorMessage.set(result.message);
        this.notifications.error('Sign In Failed', result.message);
        return;
      }

      const isAdmin = await this.authService.checkAdminStatus(result.user);
      if (!isAdmin) {
        await this.authService.signOutUser();
        const deniedMsg =
          'This account is not authorized as an administrator. Ensure your UID has the admin claim or exists in admins/{uid}.';
        this.errorMessage.set(deniedMsg);
        this.notifications.error('Access Denied', deniedMsg);
        return;
      }

      this.notifications.success('Welcome Back', 'Signed in to the Admin Dashboard.');
      await this.router.navigate(['/admin']);
    } finally {
      this.isLoading.set(false);
    }
  }
}
