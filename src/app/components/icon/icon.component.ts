import { Component, input } from '@angular/core';
import { IconName } from '../../data/projets/project.model';

/** Icône décorative du portfolio, avec sa version `-dark` pour le mode sombre ; la taille se règle avec une classe `size-*`. */
@Component({
  selector: 'app-icon',
  standalone: true,
  host: { class: 'block shrink-0' },
  template: `
    <img [src]="'assets/icon/' + name() + '.svg'" alt="" width="794" height="794" class="size-full dark:hidden" />
    <img [src]="'assets/icon/' + name() + '-dark.svg'" alt="" width="794" height="794" class="size-full hidden dark:block" />
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
}
