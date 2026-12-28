import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-flutter',
  imports: [CommonModule, RouterLink],
  templateUrl: './flutter.html',
  styleUrl: './flutter.css',
})
export class Flutter implements OnInit {
  private readonly seo = inject(SeoService);

  readonly capabilities = [
    {
      title: 'Cross-Platform Mobile Apps',
      icon: 'fa-solid fa-mobile-screen-button',
      items: ['Single codebase for Android & iOS', 'Responsive layouts across screen sizes', 'Material Design & Cupertino widgets'],
    },
    {
      title: 'UI/UX Implementation',
      icon: 'fa-solid fa-pen-ruler',
      items: ['Clean, intuitive user flows', 'Custom animations & transitions', 'Smooth scrolling & performance tuning'],
    },
    {
      title: 'Backend & API Integration',
      icon: 'fa-solid fa-plug',
      items: ['REST API integration (Laravel, JSON)', 'Firebase Auth & Cloud Firestore', 'Local data persistence with SQLite'],
    },
    {
      title: 'Quality & Deployment',
      icon: 'fa-solid fa-rocket',
      items: ['Debugging & performance profiling', 'App signing & store readiness', 'Ongoing maintenance & updates'],
    },
  ];

  ngOnInit(): void {
    this.seo.update(
      'Flutter Development Services',
      'Cross-platform Flutter and Android mobile app development services by Muhammad Hamza Naeem (Vibecoder).'
    );
  }
}
