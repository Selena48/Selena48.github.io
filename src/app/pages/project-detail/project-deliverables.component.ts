import { Component, input } from '@angular/core';
import { IconComponent } from '../../components/icon/icon.component';
import { ProjectDeliverable } from '../../data/projets/project.model';

/** Grille des livrables, en fin d'étude de cas. */
@Component({
  selector: 'app-project-deliverables',
  standalone: true,
  imports: [IconComponent],
  template: `
    <section aria-labelledby="project-deliverables-title">
      <h2 id="project-deliverables-title">{{ title() }}</h2>
      <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 list-none p-0 m-0">
        @for (d of items(); track d.label) {
        <li class="border-t border-border-subtle py-3 flex items-center gap-4">
          <app-icon [name]="d.icon" class="size-12" />
          <p class="font-semibold">{{ d.label }}</p>
        </li>
        }
      </ul>
    </section>
  `,
})
export class ProjectDeliverablesComponent {
  readonly title = input.required<string>();
  readonly items = input.required<ProjectDeliverable[]>();
}
