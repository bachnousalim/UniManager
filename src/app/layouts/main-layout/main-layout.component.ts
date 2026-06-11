import { Component, computed } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AuthService } from '../../core/services/auth.service';
import { ThemeService } from '../../core/services/theme.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  roles?: string[];
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatToolbarModule,
    MatTooltipModule
  ],
  template: `
    <mat-sidenav-container class="shell">
      <mat-sidenav #drawer class="sidebar" mode="side" opened>
        <a class="brand" routerLink="/dashboard" aria-label="Accueil UniManager">
          <span class="brand-mark">U</span>
          <span>
            <strong>UniManager</strong>
            <small>{{ currentRoleLabel() }} · {{ sidebarSubtitle() }}</small>
          </span>
        </a>

        <div class="sidebar-meta">
          <span class="role-badge">{{ currentRoleLabel() }}</span>
          <p>{{ auth.session()?.name }}</p>
        </div>

        <nav class="nav-list">
          @for (item of visibleNav(); track item.route) {
            <a
              [routerLink]="item.route"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: item.route === '/dashboard' }"
            >
              <mat-icon>{{ item.icon }}</mat-icon>
              <span>{{ item.label }}</span>
            </a>
          }
        </nav>
      </mat-sidenav>

      <mat-sidenav-content>
        <mat-toolbar class="topbar">
          <button mat-icon-button class="mobile-menu" (click)="drawer.toggle()" matTooltip="Menu">
            <mat-icon>menu</mat-icon>
          </button>
          <div>
            <strong>Bonjour, {{ auth.session()?.name }}</strong>
            <span>{{ currentRoleLabel() }}</span>
          </div>
          <span class="spacer"></span>
          <button mat-icon-button (click)="theme.toggle()" matTooltip="Changer le thème">
            <mat-icon>{{ theme.isDark() ? 'light_mode' : 'dark_mode' }}</mat-icon>
          </button>
          <a mat-icon-button routerLink="/profile" matTooltip="Profil">
            <mat-icon>account_circle</mat-icon>
          </a>
          <button mat-icon-button color="warn" (click)="auth.logout()" matTooltip="Déconnexion">
            <mat-icon>logout</mat-icon>
          </button>
        </mat-toolbar>

        <main class="content">
          <router-outlet />
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  private readonly nav: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Étudiants', icon: 'school', route: '/students', roles: ['admin', 'professeur'] },
    { label: 'Professeurs', icon: 'co_present', route: '/teachers', roles: ['admin'] },
    { label: 'Modules', icon: 'menu_book', route: '/modules' },
    { label: 'Notes', icon: 'grading', route: '/grades', roles: ['admin', 'professeur'] },
    { label: 'Emploi du temps', icon: 'calendar_month', route: '/schedule' },
    { label: 'Profil', icon: 'person', route: '/profile' }
  ];

  readonly currentRoleLabel = computed(() => {
    switch (this.auth.session()?.role) {
      case 'admin':
        return 'Administration';
      case 'professeur':
        return 'Professeur';
      case 'étudiant':
        return 'Étudiant';
      default:
        return 'Invité';
    }
  });

  readonly sidebarSubtitle = computed(() => {
    switch (this.auth.session()?.role) {
      case 'admin':
        return 'Accès complet à la gestion académique';
      case 'professeur':
        return 'Suivi des étudiants, notes et emplois du temps';
      case 'étudiant':
        return 'Consultation de votre espace personnel';
      default:
        return 'Connectez-vous pour accéder à votre espace';
    }
  });

  readonly visibleNav = computed(() => {
    const role = this.auth.session()?.role;
    return this.nav.filter((item) => !item.roles || (role && item.roles.includes(role)));
  });

  constructor(
    readonly auth: AuthService,
    readonly theme: ThemeService
  ) {}
}
