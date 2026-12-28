import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../services/notification.service';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule],
  template: `
    <div class="notifications-container" role="status" aria-live="polite">
      <div
        *ngFor="let notification of (notificationService.notifications$ | async)"
        class="vc-toast"
        [ngClass]="'vc-toast-' + notification.type"
        [@slideIn]
        (click)="removeNotification(notification.id)"
      >
        <div class="vc-toast-icon" aria-hidden="true">
          <i class="fa-solid fa-circle-check" *ngIf="notification.type === 'success'"></i>
          <i class="fa-solid fa-circle-xmark" *ngIf="notification.type === 'error'"></i>
          <i class="fa-solid fa-triangle-exclamation" *ngIf="notification.type === 'warning'"></i>
          <i class="fa-solid fa-circle-info" *ngIf="notification.type === 'info'"></i>
        </div>

        <div class="vc-toast-content">
          <div class="vc-toast-title">{{ notification.title }}</div>
          <div class="vc-toast-message">{{ notification.message }}</div>
        </div>

        <button
          type="button"
          class="vc-toast-close"
          aria-label="Dismiss notification"
          (click)="removeNotification(notification.id); $event.stopPropagation()"
        >
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .notifications-container {
      position: fixed;
      top: 84px;
      right: 20px;
      z-index: 1100;
      pointer-events: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .vc-toast {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 14px 16px;
      border-radius: 14px;
      background: var(--bg-surface-strong);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--border-strong);
      box-shadow: var(--shadow-lg);
      max-width: 390px;
      min-width: 290px;
      cursor: pointer;
      pointer-events: all;
    }

    .vc-toast-success { border-left: 4px solid var(--accent-success); }
    .vc-toast-error { border-left: 4px solid var(--accent-danger); }
    .vc-toast-warning { border-left: 4px solid var(--accent-warning); }
    .vc-toast-info { border-left: 4px solid var(--accent-secondary); }

    .vc-toast-icon { font-size: 1.15rem; margin-top: 2px; }
    .vc-toast-success .vc-toast-icon { color: var(--accent-success); }
    .vc-toast-error .vc-toast-icon { color: var(--accent-danger); }
    .vc-toast-warning .vc-toast-icon { color: var(--accent-warning); }
    .vc-toast-info .vc-toast-icon { color: var(--accent-secondary); }

    .vc-toast-content { flex: 1; min-width: 0; }
    .vc-toast-title { font-weight: 700; font-size: 0.9rem; color: var(--text-primary); }
    .vc-toast-message { font-size: 0.84rem; color: var(--text-secondary); margin-top: 2px; }

    .vc-toast-close {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      padding: 2px 4px;
      border-radius: 6px;
    }

    .vc-toast-close:hover { color: var(--text-primary); }

    @media (max-width: 576px) {
      .notifications-container {
        left: 12px;
        right: 12px;
        top: 76px;
      }
      .vc-toast {
        max-width: none;
        min-width: 0;
      }
    }
  `],
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(40px)' }),
        animate('260ms cubic-bezier(0.2, 0.9, 0.3, 1)', style({ opacity: 1, transform: 'translateX(0)' })),
      ]),
      transition(':leave', [
        animate('200ms ease', style({ opacity: 0, transform: 'translateX(40px)' })),
      ]),
    ]),
  ],
})
export class NotificationComponent {
  readonly notificationService = inject(NotificationService);

  removeNotification(id: string): void {
    this.notificationService.removeNotification(id);
  }
}
