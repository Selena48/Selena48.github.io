import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { getProfile } from '../../data/profile';
import { I18nService } from '../../services/i18n.service';
import { ColorSchemeService } from '../../services/color-scheme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet],
  host: { '(document:keydown.escape)': 'closeMenu()' },
  template: `
    <!-- Sélecteur de langue minimaliste : utilisé sur ordinateur et dans le menu mobile -->
    <ng-template #langSwitch>
      <div
        role="group"
        [attr.aria-label]="i18n.ui().nav.langSwitchAria"
        class="inline-flex items-center rounded-full bg-text-primary/10 p-1 shrink-0"
      >
        @for (l of langs; track l) {
        <button
          type="button"
          [attr.lang]="l"
          (click)="i18n.setLang(l)"
          [attr.aria-pressed]="i18n.lang() === l"
          class="relative h-6 px-2 rounded-full text-12 font-semibold cursor-pointer transition-colors hover:text-text-accent after:content-[''] after:absolute after:inset-x-0 after:-inset-y-3"
          [class.bg-surface]="i18n.lang() === l"
          [class.shadow-card]="i18n.lang() === l"
          [class.text-text-accent]="i18n.lang() === l"
          [class.text-text-secondary]="i18n.lang() !== l"
        >
          {{ l.toUpperCase() }}
        </button>
        }
      </div>
    </ng-template>

    <!-- Logo, avec sa version pour le thème sombre -->
    <ng-template #logo>
      <img src="assets/logo-2027.svg" alt="Logo" class="h-6 dark:hidden" />
      <img src="assets/logo-2027-dark.svg" alt="Logo" class="h-6 hidden dark:block" />
    </ng-template>

    <!-- Bouton clair / sombre : utilisé sur ordinateur et dans le menu mobile -->
    <ng-template #themeToggle>
      <button
        type="button"
        class="btn btn-icon size-touch shrink-0"
        [attr.aria-label]="i18n.ui().nav.darkMode"
        [attr.aria-pressed]="theme.isDark()"
        (click)="theme.toggle()"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          @if (theme.isDark()) {
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          } @else {
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          }
        </svg>
      </button>
    </ng-template>

    <!-- Icône de lien externe + mention lue par les lecteurs d'écran -->
    <ng-template #externalIcon>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
      </svg>
      <span class="sr-only">{{ i18n.ui().common.newTab }}</span>
    </ng-template>

    <header class="py-3">
      <!-- Ordinateur : barre complète, collée en haut au défilement -->
      <div
        class="site-container hidden md:flex bg-surface dark:ring-1 ring-border-subtle rounded-full shadow-[0_1px_4px_0_rgb(0_0_0_/_0.05)] items-center justify-between py-2 pl-4 pr-2 gap-4"
      >
        <a
          routerLink="/"
          class="inline-flex items-center min-h-touch text-22 font-bold text-text-accent no-underline shrink-0"
        >
          <ng-container [ngTemplateOutlet]="logo" />
        </a>

        <div class="flex items-center justify-end gap-4">
          <nav [attr.aria-label]="i18n.ui().nav.ariaLabel" class="flex items-center gap-6">
            <a routerLink="/home" fragment="projects" class="nav-link nav-link-projects">{{ i18n.ui().nav.projects }}</a>
            <a routerLink="/about" class="nav-link nav-link-about">{{ i18n.ui().nav.about }}</a>
            <a href="/CV_Selena-2026.pdf" target="_blank" rel="noopener" class="nav-link nav-link-resume">
              {{ i18n.ui().nav.resume }}
              <ng-container [ngTemplateOutlet]="externalIcon" />
            </a>
          </nav>

          <div class="flex items-center gap-2">
            <ng-container [ngTemplateOutlet]="langSwitch" />
            <ng-container [ngTemplateOutlet]="themeToggle" />
          </div>

          <a href="#contact" class="btn btn-primary whitespace-nowrap" (click)="goToContact($event)">
            {{ i18n.ui().nav.contact }}
          </a>
        </div>
      </div>

      <!-- Mobile : le logo est libre et défile avec la page -->
      <div class="site-container md:hidden">
        <a
          routerLink="/"
          (click)="closeMenu()"
          class="inline-flex items-center min-h-12 text-22 font-bold text-text-accent no-underline"
        >
          <ng-container [ngTemplateOutlet]="logo" />
        </a>
      </div>
    </header>

    <!-- Mobile : burger toujours visible en haut à droite, avec son panneau -->
    <div class="md:hidden fixed top-0 inset-x-0 z-50 py-3 pointer-events-none">
      <div class="site-container relative flex justify-end">
        <button
          type="button"
          class="pointer-events-auto inline-flex items-center justify-center size-12 rounded-full bg-surface text-text-accent shadow-card border border-border-subtle cursor-pointer hover:bg-text-primary/5 transition-colors"
          aria-controls="mobile-menu"
          [attr.aria-expanded]="menuOpen()"
          [attr.aria-label]="
            menuOpen() ? i18n.ui().common.closeMenu : i18n.ui().common.openMenu
          "
          (click)="toggleMenu()"
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round">
            @if (menuOpen()) {
            <path d="M6 6l12 12M18 6L6 18" />
            } @else {
            <path d="M4 7h16M4 12h16M4 17h16" />
            }
          </svg>
        </button>

        @if (menuOpen()) {
        <div
          id="mobile-menu"
          class="pointer-events-auto absolute right-0 top-full mt-2 w-full bg-surface border border-border-subtle rounded-card shadow-card p-4 flex flex-col gap-2"
        >
          <nav [attr.aria-label]="i18n.ui().nav.ariaLabel" class="flex flex-col">
            <a routerLink="/home" fragment="projects" (click)="closeMenu()"
              class="flex items-center min-h-touch px-4 rounded-sm font-medium text-text-primary no-underline hover:bg-text-primary/5">{{ i18n.ui().nav.projects }}</a>
            <a routerLink="/about" (click)="closeMenu()"
              class="flex items-center min-h-touch px-4 rounded-sm font-medium text-text-primary no-underline hover:bg-text-primary/5">{{ i18n.ui().nav.about }}</a>
            <a href="/CV_Selena-2026.pdf" target="_blank" rel="noopener" (click)="closeMenu()"
              class="flex items-center gap-2 min-h-touch px-4 rounded-sm font-medium text-text-primary no-underline hover:bg-text-primary/5">
              {{ i18n.ui().nav.resume }}
              <ng-container [ngTemplateOutlet]="externalIcon" />
            </a>
          </nav>

          <div class="flex items-center justify-between gap-4 pt-2 border-t border-border-subtle">
            <div class="flex items-center gap-2">
              <ng-container [ngTemplateOutlet]="langSwitch" />
              <ng-container [ngTemplateOutlet]="themeToggle" />
            </div>
            <a href="#contact" class="btn btn-primary" (click)="goToContact($event)">
              {{ i18n.ui().nav.contact }}
            </a>
          </div>
        </div>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    /* Ordinateur : la barre reste collée en haut. Mobile : seul le burger reste visible. */
    @media (min-width: 48rem) {
      :host {
        position: sticky;
        top: 0;
        z-index: 40;
      }
    }

    .nav-entry {
      border-bottom: 2px solid transparent;
    }

    .nav-link-active {
      border-bottom-color: var(--color-red-600);
      color: var(--color-text-accent);
      font-weight: 600;
    }
  `,
})
export class NavbarComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly theme = inject(ColorSchemeService);
  protected readonly profile = computed(() => getProfile(this.i18n.lang()));
  protected readonly menuOpen = signal(false);
  protected readonly langs = ['en', 'fr'] as const;

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  /** Défile jusqu'à la section #contact du footer, présente sur chaque page. */
  protected goToContact(event: Event): void {
    event.preventDefault();
    this.closeMenu();
    const target = document.getElementById('contact');
    if (!target) return;
    target.scrollIntoView();
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
}