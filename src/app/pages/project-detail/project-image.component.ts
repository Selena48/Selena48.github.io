import { Component, inject, input } from '@angular/core';
import { I18nService } from '../../services/i18n.service';

/** Image qui contient du texte : elle s'ouvre en grand dans un nouvel onglet, où l'on peut zoomer. */
@Component({
  selector: 'app-project-image',
  standalone: true,
  host: { class: 'block' },
  template: `
    <a [href]="src()" target="_blank" rel="noopener" class="flex flex-col gap-2 text-14 text-text-accent hover:text-text-primary">
      <img [src]="src()" [alt]="alt()" [width]="width()" [height]="height()" loading="lazy"
        class="scheme-light bg-surface rounded-sm border border-border-subtle w-full h-auto" />
      <span class="underline">{{ i18n.ui().projectDetail.enlarge }} <span class="sr-only">{{ i18n.ui().common.newTab }}</span></span>
    </a>
  `,
})
export class ProjectImageComponent {
  protected readonly i18n = inject(I18nService);

  readonly src = input.required<string>();
  readonly alt = input.required<string>();
  readonly width = input.required<number>();
  readonly height = input.required<number>();
}
