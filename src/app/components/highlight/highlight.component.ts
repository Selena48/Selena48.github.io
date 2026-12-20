import { Component, computed, input } from '@angular/core';

/** Annotations possibles : marqueur `**…**`, rond au stylo `((…))`, vague au stylo `~~…~~`. */
const MARKS = /(\*\*.+?\*\*|\(\(.+?\)\)|~~.+?~~)/;

/** Texte annoté à la main : les repères dans les données deviennent des dessins. */
@Component({
  selector: 'app-highlight',
  standalone: true,
  template: `@for (p of parts(); track $index) {@switch (p.mark) {@case ('**') {<mark>{{ p.text }}</mark>} @case ('((') {<span class="pen-ring">{{ p.text }}</span>} @case ('~~') {<span class="pen-wave" [class.pen-long]="p.text.length > 16">{{ p.text }}</span>} @default {<ng-container>{{ p.text }}</ng-container>}}}`,
})
export class HighlightComponent {
  readonly text = input.required<string>();
  protected readonly parts = computed(() =>
    this.text()
      .split(MARKS)
      .map((part, i) => (i % 2 ? { mark: part.slice(0, 2), text: part.slice(2, -2) } : { mark: '', text: part }))
  );
}
