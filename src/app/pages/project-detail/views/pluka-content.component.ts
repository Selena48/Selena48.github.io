import { Component, input } from '@angular/core';
import { HighlightComponent } from '../../../components/highlight/highlight.component';
import { IconComponent } from '../../../components/icon/icon.component';
import { ProjectData } from '../../../data/projets/project.model';
import { InsightComponent } from '../insight.component';
import { ProjectImageComponent } from '../project-image.component';
import { StepHeadComponent } from '../step-head.component';

/** Même trame que les autres projets : étape à gauche (5), texte à droite (7), grandes images sur toute la largeur. */
@Component({
  selector: 'app-pluka-content',
  standalone: true,
  imports: [HighlightComponent, IconComponent, InsightComponent, ProjectImageComponent, StepHeadComponent],
  host: { class: 'flex flex-col gap-24' },
  template: `
    @if (project().plukaStory; as c) {

    <!-- 1. Problème -->
    <section aria-labelledby="pluka-problem" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="pluka-problem" [step]="c.problem.step" [title]="c.problem.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        <p><app-highlight [text]="c.problem.text" /></p>
        <ul class="flex flex-col list-none p-0 m-0 pt-4">
          @for (pt of c.problem.points; track pt.title) {
          <li class="border-t border-border-subtle py-4 flex items-start gap-4">
            <app-icon [name]="pt.icon" class="size-8" />
            <div class="flex flex-col gap-1">
              <h3 class="text-17">{{ pt.title }}</h3>
              <p>{{ pt.text }}</p>
            </div>
          </li>
          }
        </ul>
        <img src="assets/projects/pluka/problem-graphic.svg" alt="" aria-hidden="true" width="99" height="67" class="self-start" />
        <p class="text-17 font-semibold"><app-highlight [text]="c.problem.question" /></p>
      </div>
    </section>

    <!-- 2. Recherche -->
    <section aria-labelledby="pluka-research" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="pluka-research" [step]="c.research.step" [title]="c.research.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.research.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
      </div>
      <app-project-image class="col-span-12" src="assets/projects/pluka/survey.png" [width]="3774" [height]="1936" [alt]="c.research.alt" />

      <h3 class="col-span-12 lg:col-span-5">{{ c.research.findingsTitle }}</h3>
      <ul class="col-span-12 lg:col-span-7 flex flex-col gap-8 list-none p-0 m-0">
        @for (f of c.research.findings; track f.title) {
        <li class="flex flex-col gap-2">
          <h4>{{ f.title }}</h4>
          <p><app-highlight [text]="f.text" /></p>
          <app-insight [text]="f.insight" />
        </li>
        }
      </ul>
    </section>

    <!-- 3. Personas et parcours -->
    <section aria-labelledby="pluka-personas" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="pluka-personas" [step]="c.personas.step" [title]="c.personas.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.personas.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
      </div>
      <app-project-image class="col-span-12" src="assets/projects/pluka/personas-journey.png" [width]="3866" [height]="2160" [alt]="c.personas.alt" />
    </section>

    <!-- 4. Identité visuelle -->
    <section aria-labelledby="pluka-identity" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="pluka-identity" [step]="c.identity.step" [title]="c.identity.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.identity.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
        <p class="font-mono text-14 text-text-accent">{{ c.identity.highlight }}</p>
        <img src="assets/projects/pluka/identity-mascot.png" width="644" height="624" [alt]="c.identity.alt" loading="lazy" class="w-full h-auto pt-4" />
      </div>
    </section>

    <!-- 5. Wireframes et prototype -->
    <section aria-labelledby="pluka-wireframing" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="pluka-wireframing" [step]="c.wireframing.step" [title]="c.wireframing.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.wireframing.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
      </div>
      <app-project-image class="col-span-12" src="assets/projects/pluka/wireframes.png" [width]="3478" [height]="1804" [alt]="c.wireframing.alt" />
    </section>

    <!-- 6. Audit et itérations -->
    <section aria-labelledby="pluka-iterations" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="pluka-iterations" [step]="c.iterations.step" [title]="c.iterations.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.iterations.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
      </div>
      <app-project-image class="col-span-12" src="assets/projects/pluka/iterations.png" [width]="4096" [height]="1576" [alt]="c.iterations.alt" />
    </section>

    <!-- 7. Résultat et suites -->
    <section aria-labelledby="pluka-outcome" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="pluka-outcome" [step]="c.outcome.step" [title]="c.outcome.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.outcome.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
      </div>
    </section>

    }
  `,
})
export class PlukaContentComponent {
  // Requis par le registre (NgComponentOutlet lui passe `project`)
  readonly project = input.required<ProjectData>();
}

@Component({
  selector: 'app-pluka-hero',
  standalone: true,
  template: `
    <img src="assets/thumbnails/thumbnail-pluka.png" alt="" width="1684" height="542" class="w-full h-auto aspect-4/3 object-cover rounded-card" />
  `,
})
export class PlukaHeroComponent {
  readonly project = input.required<ProjectData>();
}
