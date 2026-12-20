import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectBrief } from '../../data/projets/project.model';
import { I18nService } from '../../services/i18n.service';
import { ProjectView } from './project-views';

/** Résumé du projet, en bas de page : cible de la note « recruteur » de l'en-tête. */
@Component({
  selector: 'app-project-brief',
  standalone: true,
  imports: [RouterLink],
  template: `
    @let b = brief();
    @let t = i18n.ui().projectDetail.brief;
    <section aria-labelledby="project-brief-title" class="bg-surface py-16">
      <div class="site-container flex flex-col">
        <!-- La pince de la note de l'en-tête ; les trombones fins mordent plus sur la fiche -->
        <img [src]="'assets/home/trombone-' + clip() + '.svg'" alt="" aria-hidden="true"
          class="relative w-auto self-start ml-8" [class]="clip() === 'red' ? 'h-16 -mb-2' : 'h-24 -mb-6'" />

        <div class="bg-action-default text-text-on-action rounded-card p-6 sm:p-12 flex flex-col gap-8">
          <h2 id="project-brief-title" class="pb-0">{{ t.title }}</h2>

          <ul class="grid grid-cols-2 lg:grid-cols-none lg:grid-flow-col lg:auto-cols-fr gap-6 list-none p-0 m-0 pb-8 border-b border-text-on-action/20">
            @for (m of b.metrics; track m.label; let first = $first) {
            <li class="flex flex-col gap-3 max-lg:first:nth-last-[odd]:col-span-2">
              <p class="text-35 font-semibold text-accent-green-bg"><span [class.pen-star]="first" [class.pen-long]="m.value.length > 4">{{ m.value }}</span></p>
              <p>{{ m.label }}</p>
            </li>
            }
          </ul>

          <div class="site-grid">
            <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
              <h3>{{ t.challengeLabel }}</h3>
              <p>{{ b.challenge }}</p>
            </div>
            <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
              <h3>{{ t.didLabel }}</h3>
              <ul class="flex flex-col gap-2 list-disc pl-6 m-0">
                @for (item of b.did; track item) { <li>{{ item }}</li> }
              </ul>
            </div>
            <div class="col-span-12 md:col-span-4 flex flex-col gap-2">
              <h3>{{ t.resultLabel }}</h3>
              <p>{{ b.result }}</p>
              <p class="text-12">{{ b.next }}</p>
            </div>
          </div>

          <a routerLink="./" fragment="case-study" class="btn btn-secondary self-start focus-visible:outline-text-on-action!">{{ t.readAll }}</a>
        </div>
      </div>
    </section>
  `,
})
export class ProjectBriefComponent {
  protected readonly i18n = inject(I18nService);

  readonly brief = input.required<ProjectBrief>();
  readonly clip = input.required<ProjectView['clip']>();
}
