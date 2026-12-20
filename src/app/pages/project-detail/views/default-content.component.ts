import { Component, inject, input } from '@angular/core';
import { ProjectData } from '../../../data/projets/project.model';
import { I18nService } from '../../../services/i18n.service';

@Component({
    selector: 'app-default-content',
    standalone: true,
    host: { class: 'flex flex-col gap-16' },
    template: `
    @let p = project();
     <!-- 1. Contexte -->
      <section aria-labelledby="project-context-title" class="flex flex-col gap-8">
        <h2 id="project-context-title">
          {{ i18n.ui().projectDetail.contextTitle }}
        </h2>

        <div class="flex flex-col gap-4 max-w-3xl">
          @for (paragraph of p.contexte.paragraphs; track paragraph) {
          <p>{{ paragraph }}</p>
          }
        </div>

        @if (p.contexte.keyQuestion) {
        <div class="bg-surface-accent border border-border-accent rounded-card p-6 max-w-3xl">
          <p class="text-14 font-bold uppercase tracking-wider text-text-accent pb-2">
            {{ i18n.ui().projectDetail.keyQuestion }}
          </p>
          <p class="text-17">
            {{ p.contexte.keyQuestion }}
          </p>
        </div>
        }

        @if (p.contexte.metrics && p.contexte.metrics.length > 0) {
        <div class="site-grid">
          @for (metric of p.contexte.metrics; track metric.label) {
          <div class="card col-span-6 md:col-span-3 flex flex-col gap-1">
            <p>
              {{ metric.value }}
            </p>
            <p class="text-12 text-text-secondary">
              {{ metric.label }}
            </p>
          </div>
          }
        </div>
        }
      </section>

      <!-- 2. Problème -->
      <section aria-labelledby="project-problem-title" class="flex flex-col gap-8">
        <h2 id="project-problem-title">
          {{ i18n.ui().projectDetail.problemTitle }}
        </h2>

        <div class="flex flex-col gap-4 max-w-3xl">
          <p class="text-17">
            {{ p.probleme.lead }}
          </p>
          @for (paragraph of p.probleme.paragraphs; track paragraph) {
          <p>{{ paragraph }}</p>
          }
        </div>

        @if (p.probleme.points.length > 0) {
        <div class="site-grid">
          @for (point of p.probleme.points; track point.title) {
          <div class="card col-span-12 md:col-span-4 flex flex-col gap-3">
            <h3>
              {{ point.title }}
            </h3>
            <p class="text-text-secondary">
              {{ point.description }}
            </p>
          </div>
          }
        </div>
        }
      </section>

      <!-- 3. Démarche -->
      <section aria-labelledby="project-approach-title" class="flex flex-col gap-8">
        <h2 id="project-approach-title">
          {{ i18n.ui().projectDetail.approachTitle }}
        </h2>

        <div class="flex flex-col gap-4 max-w-3xl">
          <p class="text-17">
            {{ p.demarche.lead }}
          </p>
          @for (paragraph of p.demarche.paragraphs; track paragraph) {
          <p>{{ paragraph }}</p>
          }
        </div>

        @if (p.demarche.steps.length > 0) {
        <div class="site-grid">
          @for (step of p.demarche.steps; track step.title; let i = $index) {
          <div class="card col-span-12 md:col-span-6 flex flex-col gap-3">
            <span class="text-14 font-bold uppercase tracking-wider text-accent-red-shade">
              {{ formatStepNumber(i) }}
            </span>
            <h3>
              {{ step.title }}
            </h3>
            <p class="text-text-secondary">
              {{ step.description }}
            </p>
          </div>
          }
        </div>
        }
      </section>

      <!-- 4. Résultat -->
      <section aria-labelledby="project-outcome-title" class="flex flex-col gap-8">
        <h2 id="project-outcome-title">
          {{ i18n.ui().projectDetail.outcomeTitle }}
        </h2>

        <div class="flex flex-col gap-4 max-w-3xl">
          <p class="text-17">
            {{ p.resultat.lead }}
          </p>
          @for (paragraph of p.resultat.paragraphs; track paragraph) {
          <p>{{ paragraph }}</p>
          }
        </div>

        @if (p.resultat.outcomes.length > 0) {
        <div class="site-grid">
          @for (outcome of p.resultat.outcomes; track outcome.title) {
          <div class="card col-span-12 md:col-span-4 flex flex-col gap-3">
            <h3>
              {{ outcome.title }}
            </h3>
            <p class="text-text-secondary">
              {{ outcome.description }}
            </p>
          </div>
          }
        </div>
        }

        @if (p.resultat.deliverables.length > 0) {
        <div class="card flex flex-col gap-4">
          <h3>{{ i18n.ui().projectDetail.deliverablesTitle }}</h3>
          <ul class="site-grid list-none p-0 m-0">
            @for (item of p.resultat.deliverables; track item) {
            <li class="col-span-12 sm:col-span-6 flex items-start gap-3">

              <span>{{ item }}</span>
            </li>
            }
          </ul>
        </div>
        }
      </section>

      <!-- Visuels du projet (publics uniquement) -->
      @if (!p.confidentiel && p.visuels.length > 0) {
      <section aria-labelledby="project-visuals-title" class="flex flex-col gap-8">
        <h2 id="project-visuals-title">
          {{ i18n.ui().projectDetail.visualsTitle }}
        </h2>

        <div class="site-grid">
          @for (visual of p.visuels; track visual.src) {
          <figure class="card col-span-12 md:col-span-6 p-4 flex flex-col justify-between gap-3">
            <div class="overflow-hidden rounded-card scheme-light bg-surface">
              <img [src]="visual.src" [attr.width]="visual.width" [attr.height]="visual.height" [alt]="visual.alt" class="w-full h-auto block" loading="lazy" />
            </div>
            <figcaption class="text-12 text-text-secondary">
              {{ visual.caption || visual.alt }}
            </figcaption>
          </figure>
          }
        </div>
      </section>
      }
  `,
})
export class DefaultContentComponent {
    readonly project = input.required<ProjectData>();
    protected readonly i18n = inject(I18nService);

    // utilisé dans la section « Démarche » ; à reprendre de la page
    protected formatStepNumber(i: number): string {
        return String(i + 1).padStart(2, '0');
    }
}

@Component({
    selector: 'app-default-hero',
    standalone: true,
    template: `
    <div class="relative aspect-[4/3] w-full" aria-hidden="true">
      <!-- votre illustration ou animation -->
    </div>
  `,
})
export class DefaultHeroComponent {
    readonly project = input.required<ProjectData>();
}