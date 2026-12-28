import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '@angular/fire/auth';
import { Firestore } from '@angular/fire/firestore';
import { Analytics } from '@angular/fire/analytics';
import { DataConnect } from '@angular/fire/data-connect';
import { AuthService } from '../services/auth.service';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  PortfolioService,
} from '../services/portfolio.service';
import { NotificationService } from '../services/notification.service';
import { SeoService } from '../services/seo.service';
import { ContactMessage, PortfolioProfile, ProjectItem } from '../models/portfolio.models';

type AdminTab = 'projects' | 'messages' | 'profile' | 'status';

@Component({
  selector: 'app-firebase',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './firebase.html',
  styleUrl: './firebase.css',
})
export class Firebase implements OnInit {
  private readonly auth = inject(Auth);
  private readonly firestore = inject(Firestore);
  private readonly analytics = inject(Analytics);
  private readonly dataConnect = inject(DataConnect);
  private readonly authService = inject(AuthService);
  private readonly portfolioService = inject(PortfolioService);
  private readonly notifications = inject(NotificationService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  readonly activeTab = signal<AdminTab>('projects');
  readonly loading = signal(true);
  readonly saving = signal(false);

  readonly projects = signal<ProjectItem[]>([]);
  readonly projectsFromFirestore = signal(false);
  readonly messages = signal<ContactMessage[]>([]);
  readonly editingProjectId = signal<string | null>(null);
  readonly showProjectForm = signal(false);

  readonly userEmail = signal<string>('');

  readonly totalProjects = computed(() => this.projects().length);
  readonly featuredProjectsCount = computed(() => this.projects().filter((p) => p.featured).length);
  readonly totalMessages = computed(() => this.messages().length);
  readonly unreadMessagesCount = computed(() => this.messages().filter((m) => !m.read).length);

  readonly firebaseStatus = signal({
    auth: false,
    firestore: false,
    analytics: false,
    dataConnect: false,
    appName: '',
    projectId: '',
  });

  readonly projectForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    summary: ['', [Validators.required, Validators.minLength(10)]],
    description: ['', [Validators.required, Validators.minLength(15)]],
    category: ['Full Stack', Validators.required],
    technologiesText: ['', Validators.required],
    highlightsText: [''],
    imageUrl: ['assets/image/s1.jpg'],
    githubUrl: [''],
    liveUrl: [''],
    apkUrl: [''],
    year: ['2025'],
    order: [1],
    featured: [true],
  });

  readonly profileForm: FormGroup = this.fb.group({
    brandName: [DEFAULT_PROFILE.brandName, Validators.required],
    fullName: [DEFAULT_PROFILE.fullName, Validators.required],
    roleTitle: [DEFAULT_PROFILE.roleTitle, Validators.required],
    tagline: [DEFAULT_PROFILE.tagline, Validators.required],
    bio: [DEFAULT_PROFILE.bio, Validators.required],
    location: [DEFAULT_PROFILE.location, Validators.required],
    timezone: [DEFAULT_PROFILE.timezone, Validators.required],
    email: [DEFAULT_PROFILE.email, [Validators.required, Validators.email]],
    phone: [DEFAULT_PROFILE.phone, Validators.required],
    whatsappNumber: [DEFAULT_PROFILE.whatsappNumber, Validators.required],
    githubUrl: [DEFAULT_PROFILE.githubUrl, Validators.required],
    linkedinUrl: [DEFAULT_PROFILE.linkedinUrl, Validators.required],
    availability: [DEFAULT_PROFILE.availability, Validators.required],
  });

  async ngOnInit(): Promise<void> {
    this.seo.update('Admin Dashboard', 'Protected Firebase admin dashboard for Vibecoder.');
    this.userEmail.set(this.auth.currentUser?.email || '');
    this.checkFirebaseConnection();
    await this.loadDashboardData();
  }

  checkFirebaseConnection(): void {
    this.firebaseStatus.set({
      auth: !!(this.auth && this.auth.app),
      firestore: !!(this.firestore && this.firestore.app),
      analytics: !!(this.analytics && this.analytics.app),
      dataConnect: !!this.dataConnect,
      appName: this.auth?.app?.name || '',
      projectId: this.auth?.app?.options?.projectId || '',
    });
  }

  async loadDashboardData(): Promise<void> {
    this.loading.set(true);
    try {
      const [projRes, msgList, profileData] = await Promise.all([
        this.portfolioService.getProjects(false),
        this.portfolioService.getContactMessages(),
        this.portfolioService.getProfile(),
      ]);

      this.projects.set(projRes.items);
      this.projectsFromFirestore.set(projRes.fromFirestore);
      this.messages.set(msgList);
      this.profileForm.patchValue(profileData);
    } catch {
      this.notifications.error(
        'Load Error',
        'Could not load all dashboard data. Verify your Firestore rules and admin permissions.'
      );
    } finally {
      this.loading.set(false);
    }
  }

  setTab(tab: AdminTab): void {
    this.activeTab.set(tab);
  }

  openNewProjectForm(): void {
    this.editingProjectId.set(null);
    this.projectForm.reset({
      title: '',
      summary: '',
      description: '',
      category: 'Full Stack',
      technologiesText: '',
      highlightsText: '',
      imageUrl: 'assets/image/s1.jpg',
      githubUrl: '',
      liveUrl: '',
      apkUrl: '',
      year: new Date().getFullYear().toString(),
      order: this.projects().length + 1,
      featured: false,
    });
    this.showProjectForm.set(true);
  }

  editProject(project: ProjectItem): void {
    this.editingProjectId.set(project.id || null);
    this.projectForm.patchValue({
      title: project.title,
      summary: project.summary,
      description: project.description,
      category: project.category,
      technologiesText: (project.technologies || []).join(', '),
      highlightsText: (project.highlights || []).join('\n'),
      imageUrl: project.imageUrl || 'assets/image/s1.jpg',
      githubUrl: project.githubUrl || '',
      liveUrl: project.liveUrl || '',
      apkUrl: project.apkUrl || '',
      year: project.year || '',
      order: project.order ?? 1,
      featured: !!project.featured,
    });
    this.showProjectForm.set(true);
  }

  cancelProjectForm(): void {
    this.showProjectForm.set(false);
    this.editingProjectId.set(null);
  }

  async saveProject(): Promise<void> {
    if (this.projectForm.invalid) {
      this.projectForm.markAllAsTouched();
      this.notifications.warning('Validation Error', 'Please complete all required project fields.');
      return;
    }

    this.saving.set(true);
    const raw = this.projectForm.value;
    const payload: Omit<ProjectItem, 'id'> = {
      title: raw.title.trim(),
      summary: raw.summary.trim(),
      description: raw.description.trim(),
      category: raw.category,
      technologies: String(raw.technologiesText || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      highlights: String(raw.highlightsText || '')
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
      imageUrl: raw.imageUrl?.trim() || 'assets/image/s1.jpg',
      githubUrl: raw.githubUrl?.trim() || '',
      liveUrl: raw.liveUrl?.trim() || '',
      apkUrl: raw.apkUrl?.trim() || '',
      year: raw.year?.trim() || '',
      order: Number(raw.order) || 1,
      featured: !!raw.featured,
    };

    try {
      const id = this.editingProjectId();
      const result = id
        ? await this.portfolioService.updateProject(id, payload)
        : await this.portfolioService.addProject(payload);

      if (result.success) {
        this.notifications.success(
          id ? 'Project Updated' : 'Project Added',
          `"${payload.title}" has been saved to Firestore.`
        );
        this.showProjectForm.set(false);
        this.editingProjectId.set(null);
        await this.loadDashboardData();
      } else {
        this.notifications.error('Save Failed', 'Could not save project. Check Firestore rules.');
      }
    } finally {
      this.saving.set(false);
    }
  }

  async deleteProject(project: ProjectItem): Promise<void> {
    if (!project.id) return;
    if (!confirm(`Delete "${project.title}" from Firestore? This cannot be undone.`)) {
      return;
    }

    const res = await this.portfolioService.deleteProject(project.id);
    if (res.success) {
      this.notifications.success('Project Deleted', `"${project.title}" was removed.`);
      await this.loadDashboardData();
    } else {
      this.notifications.error('Delete Failed', 'Could not delete project.');
    }
  }

  async seedStarterProjects(): Promise<void> {
    this.saving.set(true);
    try {
      for (const project of DEFAULT_PROJECTS) {
        const { id, ...data } = project;
        await this.portfolioService.addProject(data);
      }
      this.notifications.success(
        'Projects Synced',
        'Your resume projects have been added to Firestore.'
      );
      await this.loadDashboardData();
    } catch {
      this.notifications.error('Sync Failed', 'Could not sync projects to Firestore.');
    } finally {
      this.saving.set(false);
    }
  }

  async toggleMessageRead(msg: ContactMessage): Promise<void> {
    if (!msg.id) return;
    const nextState = !msg.read;
    const res = await this.portfolioService.markMessageRead(msg.id, nextState);
    if (res.success) {
      this.messages.update((list) =>
        list.map((item) => (item.id === msg.id ? { ...item, read: nextState } : item))
      );
      this.notifications.success(
        nextState ? 'Marked as Read' : 'Marked as Unread',
        `Message from ${msg.name} updated.`
      );
    } else {
      this.notifications.error('Update Failed', 'Could not update message status.');
    }
  }

  async deleteMessage(msg: ContactMessage): Promise<void> {
    if (!msg.id) return;
    if (!confirm(`Delete message from "${msg.name}"?`)) {
      return;
    }
    const res = await this.portfolioService.deleteMessage(msg.id);
    if (res.success) {
      this.messages.update((list) => list.filter((item) => item.id !== msg.id));
      this.notifications.success('Message Deleted', 'Contact message removed.');
    } else {
      this.notifications.error('Delete Failed', 'Could not delete message.');
    }
  }

  async saveProfile(): Promise<void> {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      this.notifications.warning('Validation Error', 'Please complete all required profile fields.');
      return;
    }

    this.saving.set(true);
    try {
      const payload = this.profileForm.value as Partial<PortfolioProfile>;
      const res = await this.portfolioService.saveProfile(payload);
      if (res.success) {
        this.notifications.success('Profile Saved', 'Portfolio information updated in Firestore.');
      } else {
        this.notifications.error('Save Failed', 'Could not save profile info. Check Firestore rules.');
      }
    } finally {
      this.saving.set(false);
    }
  }

  formatDate(val: any): string {
    if (!val) return '—';
    const d = val instanceof Date ? val : new Date(val);
    return isNaN(d.getTime()) ? '—' : d.toLocaleString();
  }

  async signOut(): Promise<void> {
    const res = await this.authService.signOutUser();
    if (res.success) {
      this.notifications.success('Signed Out', 'You have been signed out.');
      await this.router.navigate(['/home']);
    }
  }
}
