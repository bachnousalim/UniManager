import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  readonly loading = signal(false);
  private requests = 0;

  show(): void {
    this.requests += 1;
    this.loading.set(true);
  }

  hide(): void {
    this.requests = Math.max(0, this.requests - 1);
    this.loading.set(this.requests > 0);
  }
}
