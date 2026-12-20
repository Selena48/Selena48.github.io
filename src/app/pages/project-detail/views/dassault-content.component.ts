import { Component, input } from '@angular/core';
import { HighlightComponent } from '../../../components/highlight/highlight.component';
import { IconComponent } from '../../../components/icon/icon.component';
import { ProjectData } from '../../../data/projets/project.model';
import { InsightComponent } from '../insight.component';
import { ProjectImageComponent } from '../project-image.component';
import { StepHeadComponent } from '../step-head.component';

@Component({
  selector: 'app-dassault-hero',
  standalone: true,
  template: `
    <div class="flex flex-col items-center" aria-hidden="true">
       <img src="../../../assets/companies/hero-ds.svg" alt="" class="w-full h-auto block" loading="lazy" />
    </div>
  `,
})
export class DassaultHeroComponent {
  readonly project = input.required<ProjectData>();
}

/** Même trame que les autres projets : étape ou titre à gauche (5), contenu à droite (7). */
@Component({
  selector: 'app-dassault-content',
  standalone: true,
  imports: [HighlightComponent, IconComponent, InsightComponent, ProjectImageComponent, StepHeadComponent],
  host: { class: 'flex flex-col gap-24' },
  template: `
    @if (project().dassaultStory; as c) {

    <!-- 1. Problème -->
    <section aria-labelledby="ds-problem" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="ds-problem" [step]="c.problem.step" [title]="c.problem.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        <p><app-highlight [text]="c.problem.text" /></p>
        <ul class="flex flex-col list-none p-0 m-0 pt-4">
          @for (pt of c.problem.points; track pt.title) {
          <li class="border-t border-border-subtle py-4 flex flex-col gap-1">
            <h3 class="text-17">{{ pt.title }}</h3>
            <p>{{ pt.text }}</p>
          </li>
          }
        </ul>
      </div>
    </section>

    <!-- 2. Contexte -->
    <section aria-labelledby="ds-context" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="ds-context" [step]="c.context.step" [title]="c.context.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.context.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
        <ul class="grid grid-cols-2 sm:grid-cols-4 gap-6 list-none p-0 m-0 pt-4">
          @for (m of c.context.metrics; track m.label) {
          <li class="flex flex-col gap-1">
            <p class="text-28 font-semibold">{{ m.value }}</p>
            <p class="text-12 text-text-secondary">{{ m.label }}</p>
          </li>
          }
        </ul>
      </div>
      <div class="col-span-12 bg-surface-accent rounded-card p-8 sm:p-12 flex flex-col gap-3 text-center">
        <p class="font-semibold uppercase tracking-wider text-text-accent">{{ c.context.questionLabel }}</p>
        <p class="text-20 sm:text-24 font-semibold"><app-highlight [text]="c.context.question" /></p>
      </div>
    </section>

    <!-- 3. Recherche -->
    <section aria-labelledby="ds-research" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="ds-research" [step]="c.research.step" [title]="c.research.title" />
      <p class="col-span-12 lg:col-span-7"><app-highlight [text]="c.research.note" /></p>

      @for (s of c.research.steps; track s.title; let i = $index) {
      <div class="col-span-12 lg:col-span-5 flex flex-col gap-2">
        <span aria-hidden="true" class="text-28 font-semibold text-text-accent">0{{ i + 1 }}</span>
        <h3>{{ s.title }}</h3>
        <p>{{ s.text }}</p>
      </div>
      <ul class="col-span-12 lg:col-span-7 flex flex-col list-none p-0 m-0">
        @for (m of s.methods; track m.title) {
        <li class="border-t border-border-subtle py-6 flex flex-col gap-3">
          <h4 class="text-17 flex items-center gap-3">
            <app-icon [name]="m.icon" class="size-8" />
            {{ m.title }}
          </h4>
          <p><app-highlight [text]="m.text" /></p>
          <p class="text-text-secondary">{{ m.tags.join(' · ') }}</p>
          @if (m.images) {
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            @for (v of m.images; track v.src) {
            <app-project-image class="only:col-span-full" [src]="v.src" [alt]="v.alt" [width]="v.width" [height]="v.height" />
            }
          </div>
          }
        </li>
        }
      </ul>
      }

      <div class="col-span-12 lg:col-span-5 flex flex-col gap-2">
        <h3>{{ c.research.findingsTitle }}</h3>
        <p>{{ c.research.findingsLead }}</p>
      </div>
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-8">
        <p><app-highlight [text]="c.research.findingsText" /></p>
        <ul class="grid sm:grid-cols-2 gap-8 list-none p-0 m-0">
          @for (f of c.research.findings; track f.title) {
          <li class="flex flex-col gap-2">
            <h4>{{ f.title }}</h4>
            <p>{{ f.text }}</p>
            <app-insight [text]="f.insight" />
          </li>
          }
        </ul>
      </div>
    </section>

    <!-- 4. Démarche -->
    <section aria-labelledby="ds-approach" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="ds-approach" [step]="c.approach.step" [title]="c.approach.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        <p>{{ c.approach.text }}</p>
        <ul class="flex flex-col list-none p-0 m-0 pt-4">
          @for (t of c.approach.tracks; track t.title) {
          <li class="border-t border-border-subtle py-4 flex items-start gap-4">
            <app-icon [name]="t.icon" class="size-8" />
            <div class="flex flex-col gap-1">
              <h3 class="text-17">{{ t.title }}</h3>
              <p><app-highlight [text]="t.text" /></p>
            </div>
          </li>
          }
        </ul>
      </div>
    </section>

    <!-- 5. Bibliothèque de composants -->
    <section aria-labelledby="ds-library" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="ds-library" [step]="c.library.step" [title]="c.library.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (pt of c.library.points; track pt.title) {
        <div class="flex flex-col gap-1">
          <h3 class="text-17">{{ pt.title }}</h3>
          <p>{{ pt.text }}</p>
        </div>
        }
      </div>
      <ul class="col-span-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0">
        @for (v of c.library.visuals; track v.src) {
        <li>
          <figure class="flex flex-col gap-2 m-0">
            <img [src]="v.src" [alt]="v.alt" [width]="v.width" [height]="v.height" loading="lazy"
              class="scheme-light bg-background rounded-card border border-border-subtle p-6 aspect-4/3 w-full h-auto object-contain" />
            <figcaption class="text-14 text-text-secondary">{{ v.caption }}</figcaption>
          </figure>
        </li>
        }
      </ul>
    </section>

    <!-- 6. Expérimentation -->
    <section aria-labelledby="ds-experiment" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="ds-experiment" [step]="c.experiment.step" [title]="c.experiment.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.experiment.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
      </div>

      <h3 class="col-span-12 lg:col-span-5">{{ c.experiment.protocolTitle }}</h3>
      <ul class="col-span-12 lg:col-span-7 grid sm:grid-cols-2 gap-6 list-none p-0 m-0">
        @for (p of c.experiment.protocol; track p.title) {
        <li class="flex flex-col gap-1">
          <h4>{{ p.title }}</h4>
          <p>{{ p.text }}</p>
        </li>
        }
      </ul>

      <div class="col-span-12 lg:col-span-5 flex flex-col gap-2">
        <h3>{{ c.experiment.resultsTitle }}</h3>
        <p class="text-12 text-text-secondary">{{ c.experiment.caption }}</p>
      </div>
      <ul class="col-span-12 lg:col-span-7 grid sm:grid-cols-2 gap-6 list-none p-0 m-0">
        @for (m of c.experiment.metrics; track m.label) {
        <li class="flex flex-col gap-1">
          <p class="text-35 font-semibold text-text-accent">{{ m.value }}</p>
          <span aria-hidden="true" class="h-2 rounded-full bg-surface-accent">
            <span class="block h-full rounded-full bg-text-accent" [style.width.%]="percent(m.value, 1)"></span>
          </span>
          <p>{{ m.label }}</p>
          <img [src]="m.image.src" [alt]="m.image.alt" [width]="m.image.width" [height]="m.image.height" loading="lazy"
            class="scheme-light bg-surface rounded-sm border border-border-subtle w-full h-auto mt-2" />
        </li>
        }
      </ul>

      <div class="col-span-12 flex flex-col gap-4">
        <h3 id="ds-scores">{{ c.experiment.scores.title }}</h3>
        <div class="overflow-x-auto" role="region" aria-labelledby="ds-scores" tabindex="0">
          <table class="w-full text-right">
            <thead>
              <tr>
                @for (col of c.experiment.scores.columns; track col) {
                <th scope="col" class="p-4 first:pl-0 last:pr-0 font-semibold first:text-left">{{ col }}</th>
                }
              </tr>
            </thead>
            <tbody>
              @for (r of c.experiment.scores.rows; track r.label) {
              <tr class="border-t border-border-subtle">
                <th scope="row" class="pr-4 py-2 font-normal text-left">{{ r.label }}</th>
                @for (v of r.values; track $index) {
                <td class="px-4 py-2 last:pr-0">
                  <span class="inline-flex items-center gap-3">
                    <span aria-hidden="true" class="h-2 w-16 rounded-full bg-surface-accent">
                      <span class="block h-full rounded-full bg-text-accent" [style.width.%]="percent(v, 3)"></span>
                    </span>
                    <span class="w-6">{{ v }}</span>
                  </span>
                </td>
                }
              </tr>
              }
            </tbody>
          </table>
        </div>
        <p class="text-12 text-text-secondary">{{ c.experiment.scores.note }}</p>
      </div>

      <!-- Ce qu'on en retient, à côté des trois enseignements -->
      <p class="col-span-12 lg:col-span-5 text-20 sm:text-24 font-semibold">{{ c.experiment.takeaway }}</p>
      <ul class="col-span-12 lg:col-span-7 flex flex-col list-none p-0 m-0">
        @for (l of c.experiment.learnings; track l.title) {
        <li class="border-t border-border-subtle py-4 flex items-start gap-4">
          <app-icon [name]="l.icon" class="size-8" />
          <div class="flex flex-col gap-1">
            <h3 class="text-17">{{ l.title }}</h3>
            <p><app-highlight [text]="l.text" /></p>
          </div>
        </li>
        }
      </ul>
    </section>

    <!-- 7. Cas réel -->
    <section aria-labelledby="ds-application" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="ds-application" [step]="c.application.step" [title]="c.application.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-8">
        <p><app-highlight [text]="c.application.brief" /></p>
        <ol class="grid sm:grid-cols-3 gap-6 list-none p-0 m-0">
          @for (s of c.application.steps; track s; let i = $index) {
          <li class="flex flex-col gap-2">
            <span aria-hidden="true" class="text-28 font-semibold text-text-accent">0{{ i + 1 }}</span>
            <p>{{ s }}</p>
          </li>
          }
        </ol>
        <p><app-highlight [text]="c.application.conclusion" /></p>
        <p class="font-mono text-14 text-text-accent">{{ c.application.highlight }}</p>
      </div>
    </section>

    <!-- 8. Résultats et limites -->
    <section aria-labelledby="ds-outcome" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="ds-outcome" [step]="c.outcome.step" [title]="c.outcome.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-8">
        @for (col of c.outcome.columns; track col.title) {
        <div class="flex flex-col gap-2">
          <h3 class="text-17">{{ col.title }}</h3>
          <ul class="flex flex-col gap-2 list-disc pl-6 m-0">
            @for (i of col.items; track i) { <li><app-highlight [text]="i" /></li> }
          </ul>
        </div>
        }
      </div>
    </section>

    <!-- 9. Vision -->
    <section aria-labelledby="ds-vision" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="ds-vision" [step]="c.vision.step" [title]="c.vision.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-8">
        <div class="flex flex-col gap-4">
          @for (p of c.vision.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
        </div>
        <ol class="grid sm:grid-cols-3 gap-6 list-none p-0 m-0">
          @for (s of c.vision.steps; track s.title) {
          <li class="flex flex-col gap-2">
            <h3 class="text-17 text-text-accent">{{ s.title }}</h3>
            <p class="font-semibold">{{ s.lead }}</p>
            <ul class="flex flex-col gap-2 list-disc pl-4 m-0">
              @for (i of s.items; track i) { <li>{{ i }}</li> }
            </ul>
          </li>
          }
        </ol>
        <p class="text-17 font-semibold">{{ c.vision.closing }}</p>
      </div>
    </section>

    }
  `,
})
export class DassaultContentComponent {
  // Requis par le registre (NgComponentOutlet lui passe `project`)
  readonly project = input.required<ProjectData>();

  /** Longueur d'une barre de score ; les valeurs sont écrites dans la langue de la page (« 0,25 » ou « 0.25 »). */
  protected percent(value: string, max: number): number {
    return (parseFloat(value.replace(',', '.')) / max) * 100;
  }
}
