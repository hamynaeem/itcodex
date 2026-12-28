import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SKILL_CATEGORIES } from '../services/portfolio.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-skills',
  imports: [CommonModule, RouterLink],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  private readonly seo = inject(SeoService);

  readonly categories = SKILL_CATEGORIES;

  ngOnInit(): void {
    this.seo.update(
      'Technical Skills',
      'Categorized technical skills of Muhammad Hamza Naeem: Flutter, Dart, Angular, TypeScript, JavaScript, Firebase, Cloudflare, SQLite, REST APIs, HTML & CSS, Git & GitHub.'
    );
  }
}
