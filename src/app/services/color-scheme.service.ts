import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

/** Même clé que le script de src/index.html, qui applique le thème avant l'affichage. */
const STORAGE_KEY = 'portfolio-theme';

@Injectable({ providedIn: 'root' })
export class ColorSchemeService {
  private readonly root = inject(DOCUMENT).documentElement;

  private readonly _isDark = signal(this.root.classList.contains('dark'));
  readonly isDark = this._isDark.asReadonly();

  toggle(): void {
    const dark = !this._isDark();
    this._isDark.set(dark);
    this.root.classList.toggle('dark', dark);
    this.root.style.colorScheme = dark ? 'dark' : 'light';
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
  }
}
