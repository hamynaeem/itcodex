import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DEFAULT_PROFILE, PortfolioService } from '../services/portfolio.service';
import { NotificationService } from '../services/notification.service';
import { SeoService } from '../services/seo.service';
import { PortfolioProfile } from '../models/portfolio.models';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly portfolioService = inject(PortfolioService);
  private readonly notifications = inject(NotificationService);
  private readonly seo = inject(SeoService);

  readonly profile = signal<PortfolioProfile>(DEFAULT_PROFILE);
  readonly isSending = signal(false);
  readonly submittedSuccess = signal(false);
  readonly submitError = signal<string | null>(null);

  readonly contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    subject: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(140)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
  });

  async ngOnInit(): Promise<void> {
    this.seo.update(
      'Contact',
      'Contact Muhammad Hamza Naeem (Vibecoder) for Flutter, Angular, Firebase, and full stack development inquiries.'
    );
    const data = await this.portfolioService.getProfile();
    this.profile.set(data);
  }

  hasError(field: string, error?: string): boolean {
    const control = this.contactForm.get(field);
    if (!control || (!control.touched && !control.dirty)) {
      return false;
    }
    return error ? control.hasError(error) : control.invalid;
  }

  async onSubmit(): Promise<void> {
    this.submitError.set(null);
    this.submittedSuccess.set(false);

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.notifications.warning('Check Your Form', 'Please complete all required fields properly.');
      return;
    }

    this.isSending.set(true);
    const { name, email, subject, message } = this.contactForm.value;

    try {
      const result = await this.portfolioService.submitContactMessage({
        name,
        email,
        subject,
        message,
      });

      if (result.success) {
        this.submittedSuccess.set(true);
        this.contactForm.reset();
        this.notifications.success(
          'Message Sent',
          'Thank you for reaching out. Your message has been saved and I will respond soon.'
        );
      } else {
        const messageText =
          result.error?.code === 'permission-denied'
            ? 'Unable to submit right now due to Firestore security rules. Please try WhatsApp or email directly.'
            : 'Unable to send your message right now. Please try again or reach out via WhatsApp or email.';
        this.submitError.set(messageText);
        this.notifications.error('Submission Failed', messageText);
      }
    } finally {
      this.isSending.set(false);
    }
  }

  getWhatsAppUrl(): string {
    const { name, subject, message } = this.contactForm.value || {};
    const phone = this.profile().whatsappNumber;
    if (name || subject || message) {
      const text = [
        name ? `Hi Hamza, I'm ${name}.` : 'Hi Hamza,',
        subject ? `Subject: ${subject}` : '',
        message ? `\n${message}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    }
    return `https://wa.me/${phone}?text=${encodeURIComponent('Hi Hamza, I would like to discuss a project.')}`;
  }
}
