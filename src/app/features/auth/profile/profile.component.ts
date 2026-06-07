import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  template: `
    <section class="page">
      <header class="page-header">
        <div>
          <span class="eyebrow">Compte</span>
          <h1 class="page-title">Profil</h1>
          <p class="page-subtitle">Informations de la session active.</p>
        </div>
      </header>

      <mat-card class="profile-card">
        <mat-card-content>
          <mat-icon>account_circle</mat-icon>
          <h2>{{ auth.session()?.name }}</h2>
          <p>{{ auth.session()?.email }}</p>
          <span class="status-chip">{{ auth.session()?.role }}</span>
        </mat-card-content>
      </mat-card>
    </section>
  `,
  styles: [
    `
      .profile-card {
        max-width: 460px;
        border-radius: 8px;
      }

      mat-card-content {
        display: grid;
        gap: 8px;
      }

      mat-icon {
        width: 56px;
        height: 56px;
        font-size: 56px;
        color: var(--app-primary);
      }

      h2,
      p {
        margin: 0;
      }

      p {
        color: var(--app-muted);
      }
    `
  ]
})
export class ProfileComponent {
  constructor(readonly auth: AuthService) {}
}
