import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICE_OFFERINGS } from '../services/portfolio.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-services',
  imports: [CommonModule, RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {
  private readonly seo = inject(SeoService);

  readonly offerings = SERVICE_OFFERINGS;

  ngOnInit(): void {
    this.seo.update(
      'Services',
      'Services offered by Vibecoder: Flutter App Development, Android Development, Web & Angular Development, Firebase Integration, API & Database Integration, UI/UX Implementation.'
    );
  }
}
