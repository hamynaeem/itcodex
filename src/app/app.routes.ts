import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Skills } from './skills/skills';
import { Projects } from './projects/projects';
import { Services } from './services/services';
import { Resume } from './resume/resume';
import { Contact } from './contact/contact';
import { PrivacyPolicy } from './privacy-policy/privacy-policy';
import { Flutter } from './flutter/flutter';
import { Website } from './website/website';
import { User } from './user/user';
import { Firebase } from './firebase/firebase';
import { adminGuard, nonAuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Primary portfolio routes
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'skills', component: Skills },
  { path: 'projects', component: Projects },
  { path: 'services', component: Services },
  { path: 'resume', component: Resume },
  { path: 'contact', component: Contact },
  { path: 'privacy-policy', component: PrivacyPolicy },
  { path: 'trackpro-vault/privacy-policy', component: PrivacyPolicy },
  { path: 'privacy', redirectTo: 'privacy-policy', pathMatch: 'full' },

  // Focused capability pages (preserved from existing app)
  { path: 'flutter', component: Flutter },
  { path: 'website', component: Website },

  // Auth & protected Admin Dashboard
  { path: 'login', component: User, canActivate: [nonAuthGuard] },
  { path: 'admin', component: Firebase, canActivate: [adminGuard] },

  // Backwards-compatible redirects for legacy capitalized routes
  { path: 'Home', redirectTo: 'home', pathMatch: 'full' },
  { path: 'About', redirectTo: 'about', pathMatch: 'full' },
  { path: 'Services', redirectTo: 'services', pathMatch: 'full' },
  { path: 'Contact', redirectTo: 'contact', pathMatch: 'full' },
  { path: 'Resume', redirectTo: 'resume', pathMatch: 'full' },
  { path: 'Flutter', redirectTo: 'flutter', pathMatch: 'full' },
  { path: 'Website', redirectTo: 'website', pathMatch: 'full' },
  { path: 'user', redirectTo: 'login', pathMatch: 'full' },
  { path: 'firebase', redirectTo: 'admin', pathMatch: 'full' },
  { path: 'Firebase', redirectTo: 'admin', pathMatch: 'full' },

  // Fallback
  { path: '**', redirectTo: 'home' },
];
