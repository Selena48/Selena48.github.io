import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectData } from '../../data/projets/project.model';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article [routerLink]="['/projects', project.slug]"
  class="group project-card relative cursor-pointer bg-surface border border-border-subtle hover:border-border-control rounded-card hover:shadow-card overflow-hidden transition-colors">
      <!-- Bannière visuelle du projet avec pastille contexte et organisation -->
      <div class="relative h-[240px] bg-surface-accent border-b border-border-subtle overflow-hidden">
  @if (bannerSrc; as src) {
    <img
      [src]="src"
      [alt]="project.visuels[0].alt"
      class="absolute inset-0 size-full object-cover"
      loading="lazy"
    />
    <div aria-hidden="true" class="absolute inset-0 bg-[#00000033] pointer-events-none"></div>
  }
        <div class="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <span class="tag">
            {{ project.stamp }}
          </span>
        </div>
      </div>

      <!-- Corps en 2 colonnes fidèle à la maquette -->
      <div class="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div class="flex flex-col gap-3 md:border-r md:border-text-primary/10 md:pr-6">
          <h3 class="leading-tight">
            {{ project.titre }}
          </h3>
          <p class="text-text-secondary">
            {{ project.summaryContext }}
          </p>
          <span class="text-12 flex items-center gap-2">
            <img [src]="project.img" [alt]="project.organisation" class="h-8 w-auto object-contain">
            {{ project.organisation }} · {{ project.periode }}
          </span>
        </div>

        <div class="flex flex-col justify-between gap-4 h-full">
          <div class="flex flex-col gap-3">
            <div>
              <p class="text-14 font-bold text-text-primary">
                {{ i18n.ui().projectCard.challengeLabel }}
              </p>
              <p class="text-12 text-text-secondary">
                {{ project.probleme.lead }}
              </p>
            </div>

            <div>
              <p class="text-14 font-bold text-text-primary">
                {{ i18n.ui().projectCard.outcomeLabel }}
              </p>
              <p class="text-12 text-text-secondary">
                {{ project.summaryResult }}
              </p>
            </div>
          </div>

          <div class="flex items-center justify-between gap-3 pt-2">
            <ng-content select="[card-action]" />
            <a [routerLink]="['/projects', project.slug]"
  class="btn btn-primary btn-icon ml-auto card-stretched group-hover:bg-action-hover">
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
      class="motion-safe:transition-transform group-hover:translate-x-[2px]">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
    <span class="sr-only">{{ i18n.ui().projectCard.viewMore }} : {{ project.titre }}</span>
  </a>
</div>
        </div>
      </div>
    </article>
  `,
  styles: `
    .project-card:has(a:focus-visible) {
      outline: 3px solid var(--color-yellow-400);
      outline-offset: 2px;
    }
  `,
})
export class ProjectCardComponent {
  protected readonly i18n = inject(I18nService);

  @Input({ required: true }) project!: ProjectData;

  get bannerSrc(): string | null {
    if (this.project.confidentiel || this.project.visuels.length === 0) {
      return null;
    }
    return this.project.visuels[0].src;
  }
}
