import { Component, input } from '@angular/core';

/** Ce qu'un constat implique pour le design, au bout d'une petite flèche. */
@Component({
  selector: 'app-insight',
  standalone: true,
  host: { class: 'flex items-start gap-2' },
  template: `
    <img src="assets/projects/pluka/insight-arrow.svg" alt="" aria-hidden="true" width="27" height="25" class="shrink-0 dark:invert dark:hue-rotate-180" />
    <p class="font-mono text-14 text-text-accent">{{ text() }}</p>
  `,
})
export class InsightComponent {
  readonly text = input.required<string>();
}
