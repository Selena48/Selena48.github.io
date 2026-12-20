import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getProfile } from '../../data/profile';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer-dark-band mt-24 overflow-hidden mx-auto sm:max-w-[90%]">
      <!-- Bandeau Contact (aplat teal, coins arrondis en haut) -->
      <section id="contact" aria-labelledby="footer-contact-title" class="py-16">
        <div class="site-container flex flex-col md:flex-row md:items-center gap-12">
          <div class="flex-1 min-w-0 flex flex-col gap-4">
            <p class="text-12 uppercase text-text-on-action">
              {{ i18n.ui().footer.contactEyebrow }}
            </p>
            <h2 id="footer-contact-title" class="pb-0 text-28 sm:text-35 font-semibold text-text-on-action max-w-[680px]">
              {{ i18n.ui().footer.contactTitle }}
            </h2>
            <p class="text-18 text-text-on-action max-w-[680px]">
              {{ i18n.ui().footer.contactSubtitle }}
            </p>
          </div>

          <div class="w-full md:w-[392px] shrink-0 flex flex-col gap-2">
            <a
              [href]="'mailto:' + profile().email"
              class="bg-surface rounded-md px-[20px] py-4 flex flex-col gap-1 no-underline hover:bg-blue-50 dark:hover:bg-action-default transition-colors"
            >
              <span class="text-12 uppercase text-text-accent">
                {{ i18n.ui().footer.emailLabel }}
              </span>
              <span class="text-18 text-text-accent underline break-all">
                {{ profile().email }}
              </span>
            </a>

            <a
              [href]="profile().linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="bg-blue-600 dark:bg-action-default rounded-md px-[20px] py-3 text-14 text-text-on-action no-underline hover:bg-blue-500 dark:hover:bg-action-hover transition-colors"
            >
              LinkedIn
              <span class="sr-only">{{ i18n.ui().common.newTab }}</span>
            </a>
          </div>
        </div>
      </section>

      <!-- Séparateur : même largeur que le contenu, pas que le bandeau -->
      <div aria-hidden="true" class="site-container">
        <div class="h-px bg-text-on-action/20"></div>
      </div>

      <!-- Pied de page : motif vert + dégradé, grand « Bonjour » en fond -->
      <div class="footer-pattern relative isolate overflow-hidden pt-8 md:pt-16 pb-12">
        <img
          src="../../assets/bonjour-footer.svg"
          alt=""
          aria-hidden="true"
          class="pointer-events-none select-none absolute -z-10 -left-[26px] -bottom-[44px] w-[min(854px,150%)] max-w-none -rotate-[1.39deg]"
        />

        <div class="site-container flex flex-col gap-8">
          <div class="grid grid-cols-2 gap-8 md:flex md:gap-0 md:min-h-[233px]">
            <div class="col-span-2 md:flex-1 flex flex-col gap-3">
              <a
                routerLink="/"
                class="inline-flex items-center min-h-touch text-22 font-semibold text-text-on-action no-underline self-start"
              >
                <span>{{ profile().name }}</span>
              </a>
              <p class="text-14 text-text-on-action max-w-md">
                {{ profile().role }} · {{ profile().oneLiner }}
              </p>
            </div>

            <div class="md:w-[201px] flex flex-col gap-2">
              <p class="text-22 font-semibold text-text-on-action">
                {{ i18n.ui().footer.pages }}
              </p>
              <a routerLink="/projects" class="nav-link nav-link-projects self-start">
                {{ i18n.ui().nav.projects }}
              </a>
              <a routerLink="/about" class="nav-link nav-link-about self-start">
                {{ i18n.ui().nav.about }}
              </a>
              <a
                [href]="profile().resumeHref"
                target="_blank"
                rel="noopener noreferrer"
                class="nav-link nav-link-resume self-start"
              >
                {{ i18n.ui().footer.resume }}
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
              </svg>
                <span class="sr-only">{{ i18n.ui().common.newTab }}</span>
              </a>
            </div>

            <div class="md:w-auto md:min-w-[177px] shrink-0 flex flex-col gap-2">
              <p class="text-22 font-semibold text-text-on-action">
                {{ i18n.ui().footer.connect }}
              </p>
              <a
                [href]="'mailto:' + profile().email"
                class="inline-flex items-center min-h-touch text-14 text-text-on-action hover:underline break-all md:break-normal md:whitespace-nowrap"
              >
                {{ profile().email }}
              </a>
              <a
                [href]="profile().resumeHref"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center min-h-touch text-14 text-text-on-action hover:underline"
              >
                {{ i18n.ui().footer.resume }}
              </a>
              <a
                [href]="profile().linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center min-h-touch text-14 text-text-on-action hover:underline"
              >
                LinkedIn
              </a>
              <a
                [href]="profile().github"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center min-h-touch text-14 text-text-on-action hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>

          <div class="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-14 text-text-on-action">
            <p>© {{ currentYear }} {{ profile().name }}</p>
            <p>{{ profile().locations }}</p>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly profile = computed(() => getProfile(this.i18n.lang()));
  protected readonly currentYear = new Date().getFullYear();
}