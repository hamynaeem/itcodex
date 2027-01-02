import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEFAULT_PROFILE } from '../services/portfolio.service';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-privacy-policy',
  imports: [CommonModule, RouterLink],
  templateUrl: './privacy-policy.html',
  styleUrl: './privacy-policy.css',
})
export class PrivacyPolicy implements OnInit {
  private readonly seo = inject(SeoService);

  readonly supportEmail = DEFAULT_PROFILE.email;
  readonly effectiveDate = 'January 2, 2027';
  readonly appName = 'TrackPro Vault';
  readonly developer = 'ItsCodeX';

  ngOnInit(): void {
    this.seo.update(
      'TrackPro Vault – Privacy Policy',
      'Privacy Policy for TrackPro Vault, a secure document management application developed by ItsCodeX.'
    );
  }
}
