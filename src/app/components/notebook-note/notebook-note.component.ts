import { Component, Input, inject } from '@angular/core';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-notebook-note',
  standalone: true,
  imports: [],
  template: `
    <aside
      class="card flex flex-col gap-2"
      [class.note-tilt-pos]="tilt === 'positive'"
      [class.note-tilt-neg]="tilt === 'negative'"
    >
      <div class="flex items-center gap-2">
        <span class="text-14 uppercase tracking-wider font-semibold text-text-accent">
          {{ i18n.ui().notebookNote.label }}
        </span>
      </div>

      <p class="font-hand text-22/6">
        {{ note }}
      </p>
    </aside>
  `,
})
export class NotebookNoteComponent {
  protected readonly i18n = inject(I18nService);

  @Input({ required: true }) note!: string;
  @Input() tilt: 'positive' | 'negative' = 'positive';
}
