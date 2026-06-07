import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  template: `
    @if (loading.loading()) {
      <div class="loading-overlay" aria-label="Chargement">
        <mat-spinner diameter="42" />
      </div>
    }
  `,
  styles: [
    `
      .loading-overlay {
        position: fixed;
        inset: 0;
        z-index: 2000;
        display: grid;
        place-items: center;
        background: rgba(245, 248, 252, 0.42);
        backdrop-filter: blur(2px);
      }
    `
  ]
})
export class LoadingSpinnerComponent {
  constructor(readonly loading: LoadingService) {}
}
