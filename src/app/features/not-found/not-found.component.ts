import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule],
  template: `
    <section class="not-found">
      <mat-icon>travel_explore</mat-icon>
      <h1>Page introuvable</h1>
      <p>La page demandée n’existe pas dans UniManager.</p>
      <a mat-flat-button color="primary" routerLink="/dashboard">Retour au dashboard</a>
    </section>
  `,
  styles: [
    `
      .not-found {
        min-height: 100vh;
        display: grid;
        place-content: center;
        gap: 12px;
        text-align: center;
        background: var(--app-bg);
      }

      mat-icon {
        justify-self: center;
        width: 72px;
        height: 72px;
        font-size: 72px;
        color: var(--app-primary);
      }

      h1,
      p {
        margin: 0;
      }

      p {
        color: var(--app-muted);
      }
    `
  ]
})
export class NotFoundComponent {}
