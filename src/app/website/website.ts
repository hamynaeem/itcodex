import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-website',
  imports: [CommonModule, RouterLink],
  templateUrl: './website.html',
  styleUrl: './website.css',
})
export class Website implements OnInit {
  private readonly seo = inject(SeoService);

  readonly capabilities = [
    {
      title: 'Angular Single-Page Applications',
      icon: 'fa-brands fa-angular',
      items: ['Standalone components & Angular Router', 'Strict TypeScript architecture', 'Responsive Bootstrap 5 layouts'],
    },
    {
      title: 'Dashboards & Admin Panels',
      icon: 'fa-solid fa-gauge-high',
      items: ['Protected routes with role-based guards', 'CRUD management powered by Firestore', 'Reactive forms with validation'],
    },
    {
      title: 'Backend & Cloud Integration',
      icon: 'fa-solid fa-cloud',
      items: ['Firebase Auth, Firestore & Hosting', 'REST API integration (Laravel, JSON)', 'Cloudflare edge deployment'],
    },
    {
      title: 'Performance, SEO & Accessibility',
      icon: 'fa-solid fa-bolt',
      items: ['Semantic HTML & keyboard navigation', 'Dynamic page titles & Open Graph meta', 'Clean dark & light theme support'],
    },
  ];

  ngOnInit(): void {
    this.seo.update(
      'Angular & Web Development Services',
      'Modern Angular 21, TypeScript, Bootstrap 5, and Firebase web application development services by Muhammad Hamza Naeem (Vibecoder).'
    );
  }
}
