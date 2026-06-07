import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDark = signal(localStorage.getItem('unimanager_theme') === 'dark');

  constructor() {
    this.apply();
  }

  toggle(): void {
    this.isDark.update((value) => !value);
    localStorage.setItem('unimanager_theme', this.isDark() ? 'dark' : 'light');
    this.apply();
  }

  private apply(): void {
    document.body.classList.toggle('dark-mode', this.isDark());
  }
}
