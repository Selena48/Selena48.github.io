import { Component, input } from '@angular/core';
import { HighlightComponent } from '../../../components/highlight/highlight.component';
import { ProjectData } from '../../../data/projets/project.model';
import { HoldSignalComponent } from '../hold-signal.component';
import { InsightComponent } from '../insight.component';
import { ProjectImageComponent } from '../project-image.component';
import { StepHeadComponent } from '../step-head.component';

/** Une seule trame pour toute la page : titre ou image à gauche (5), texte à droite (7). */
@Component({
  selector: 'app-lightcrowd-content',
  standalone: true,
  imports: [HighlightComponent, HoldSignalComponent, InsightComponent, ProjectImageComponent, StepHeadComponent],
  host: { class: 'flex flex-col gap-24' },
  template: `
    @if (project().lightcrowdStory; as c) {

    <!-- 1. Problème -->
    <section aria-labelledby="lc-problem" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="lc-problem" [step]="c.problem.step" [title]="c.problem.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        <p><app-highlight [text]="c.problem.origin" /></p>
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
    <section aria-labelledby="lc-context" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="lc-context" [step]="c.context.step" [title]="c.context.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.context.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
        <ul class="grid grid-cols-3 gap-6 list-none p-0 m-0 pt-4">
          @for (m of c.context.metrics; track m.label) {
          <li class="flex flex-col gap-1">
            <p class="text-28 font-semibold">{{ m.value }}</p>
            <p class="text-12 text-text-secondary">{{ m.label }}</p>
          </li>
          }
        </ul>
      </div>
    </section>

    <!-- 3. Recherche -->
    <section aria-labelledby="lc-research" class="site-grid gap-y-12">
      <div class="col-span-12 lg:col-span-5 flex flex-col gap-6">
        <app-step-head anchor="lc-research" [step]="c.research.step" [title]="c.research.title" />
        <img src="assets/projects/lightcrowd/field-research.png" width="569" height="370" [alt]="c.research.alt" loading="lazy" class="w-full h-auto" />
      </div>
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-12">
        <div class="flex flex-col gap-4">
          @for (p of c.research.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
          <p class="font-mono text-14 text-text-accent">{{ c.research.quote }}</p>
        </div>
        <div class="flex flex-col gap-6">
          <h3>{{ c.research.findingsTitle }}</h3>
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
      </div>

      <div class="col-span-12 bg-surface-accent rounded-card p-8 sm:p-12 flex flex-col gap-3 text-center">
        <p class="font-semibold uppercase tracking-wider text-text-accent">{{ c.research.questionLabel }}</p>
        <p class="text-24 sm:text-28 font-semibold"><app-highlight [text]="c.research.question" /></p>
      </div>
    </section>

    <!-- 4. Idéation -->
    <section aria-labelledby="lc-ideation" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="lc-ideation" [step]="c.ideation.step" [title]="c.ideation.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        <h3>{{ c.ideation.principles.title }}</h3>
        <p><app-highlight [text]="c.ideation.principles.text" /></p>
        <ul class="grid sm:grid-cols-3 gap-6 list-none p-0 m-0 pt-4">
          @for (i of c.ideation.principles.items; track i.title) {
          <li class="flex flex-col gap-1">
            <h4>{{ i.title }}</h4>
            <p>{{ i.text }}</p>
          </li>
          }
        </ul>
      </div>
      <app-project-image class="col-span-12 [&_img]:p-4" src="assets/projects/lightcrowd/design-dimensions.png" [width]="1040" [height]="632" [alt]="c.ideation.principles.alt" />

      <div class="col-span-12 lg:col-span-5 flex flex-col gap-4">
        <h3>{{ c.ideation.concept.title }}</h3>
        @for (p of c.ideation.concept.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
      </div>
      <app-project-image class="col-span-12 lg:col-span-7" src="assets/projects/lightcrowd/storyboard.png" [width]="1040" [height]="1102" [alt]="c.ideation.concept.alt" />
    </section>

    <!-- 5. Accessibilité et esthétique -->
    <section aria-labelledby="lc-design" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="lc-design" [step]="c.design.step" [title]="c.design.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-8">
        <div class="flex flex-col gap-4">
          <h3>{{ c.design.accessibility.title }}</h3>
          <ul class="flex flex-col gap-2 list-disc pl-6 m-0">
            @for (i of c.design.accessibility.items; track i) { <li><app-highlight [text]="i" /></li> }
          </ul>
        </div>
        <div class="flex flex-col gap-4">
          <h3>{{ c.design.aesthetic.title }}</h3>
          <p><app-highlight [text]="c.design.aesthetic.text" /></p>
        </div>
        <p class="font-mono text-14 text-text-accent">{{ c.design.note }}</p>
      </div>
    </section>

    <!-- 6. Solution -->
    <section aria-labelledby="lc-solution" class="site-grid gap-y-12 items-center">
      <app-step-head class="col-span-12 lg:col-span-5 self-start" anchor="lc-solution" [step]="c.solution.step" [title]="c.solution.title" />
      <p class="col-span-12 lg:col-span-7 text-17 self-start"><app-highlight [text]="c.solution.overview" /></p>

      @for (f of c.solution.features; track f.title; let i = $index) {
      <img [src]="'assets/projects/lightcrowd/' + visuals[i].file" [width]="visuals[i].width" [height]="visuals[i].height" [alt]="f.alt" loading="lazy"
        class="col-span-12 lg:col-span-5 w-full h-auto" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        <h3>{{ f.title }}</h3>
        <p><app-highlight [text]="f.text" /></p>
        @if (f.steps) {
        <!-- Geste → signal → réaction -->
        <p class="font-mono text-14 text-text-accent">{{ f.steps }}</p>
        }
        @if (i === 0) { <app-hold-signal [texts]="c.solution.tryIt" /> }
      </div>
      }

      <p class="col-span-12 lg:col-span-7 lg:col-start-6 font-mono text-14 text-text-accent">{{ c.solution.question }}</p>
    </section>

    <!-- 7. Adoption -->
    <section aria-labelledby="lc-adoption" class="site-grid">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="lc-adoption" [step]="c.adoption.step" [title]="c.adoption.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-8">
        <p><app-highlight [text]="c.adoption.text" /></p>
        <ol class="grid sm:grid-cols-3 gap-6 list-none p-0 m-0">
          @for (s of c.adoption.steps; track s.title; let i = $index) {
          <li class="flex flex-col gap-2">
            <span aria-hidden="true" class="text-28 font-semibold text-text-accent">0{{ i + 1 }}</span>
            <h3 class="text-17">{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </li>
          }
        </ol>
      </div>
    </section>

    <!-- 8. Prototypage et tests -->
    <section aria-labelledby="lc-testing" class="site-grid gap-y-12">
      <app-step-head class="col-span-12 lg:col-span-5" anchor="lc-testing" [step]="c.testing.step" [title]="c.testing.title" />
      <div class="col-span-12 lg:col-span-7 flex flex-col gap-4">
        @for (p of c.testing.paragraphs; track p) { <p><app-highlight [text]="p" /></p> }
      </div>

      @for (t of [c.testing.first, c.testing.adjustments, c.testing.second]; track t.label; let i = $index) {
      @if (t.alt) {
      <img [src]="'assets/projects/lightcrowd/test-' + (i === 0 ? 2 : 3) + '.png'" width="382" height="346" [alt]="t.alt" loading="lazy"
        class="col-span-12 lg:col-span-5 w-full h-auto aspect-4/3 object-cover rounded-card" />
      }
      <div class="col-span-12 lg:col-span-7 lg:col-start-6 flex flex-col gap-4">
        <div>
          <p class="font-semibold text-text-accent">{{ t.label }}</p>
          <h3>{{ t.title }}</h3>
        </div>
        <p><app-highlight [text]="t.text" /></p>
        <ul class="flex flex-col gap-2 list-disc pl-6 m-0">
          @for (f of t.findings; track f) { <li>{{ f }}</li> }
        </ul>
      </div>
      }
    </section>

    }
  `,
})
export class LightCrowdContentComponent {
  // Requis par le registre (NgComponentOutlet lui passe `project`)
  readonly project = input.required<ProjectData>();

  /** Visuels des fonctions, dans l'ordre de `solution.features`. */
  protected readonly visuals = [
    { file: 'emergency-signal.png', width: 431, height: 223 },
    { file: 'group-signal.png', width: 431, height: 223 },
    { file: 'mobile-app.png', width: 430, height: 420 },
  ];
}

@Component({
    selector: 'app-lightcrowd-hero',
    standalone: true,
    template: `
    <img src="assets/thumbnails/thumbnail-lightcrowd.png" alt="" width="1684" height="542" class="w-full h-auto aspect-3/2 object-right object-cover rounded-card" />
  `,
})
export class LightCrowdHeroComponent {
    readonly project = input.required<ProjectData>();
}
