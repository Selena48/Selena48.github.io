import { Component, input } from '@angular/core';

/** En-tête d'une section : le nom de l'étape, puis la phrase qui la raconte. */
@Component({
  selector: 'app-step-head',
  standalone: true,
  host: { class: 'flex flex-col gap-2' },
  template: `
    <h2 tabindex="-1" [id]="anchor()" class="pb-0">{{ step() }}</h2>
    <p class="text-17 text-text-secondary">{{ title() }}</p>
  `,
})
export class StepHeadComponent {
  /** Identifiant du titre : cible du sommaire. */
  readonly anchor = input.required<string>();
  readonly step = input.required<string>();
  readonly title = input.required<string>();
}
