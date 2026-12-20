import { Component, Input, inject } from '@angular/core';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-ticket-cdi',
  standalone: true,
  template: `
    <aside class="relative bg-green-50 text-green-800 rounded-sm shadow-card overflow-hidden" [attr.aria-label]="i18n.ui().ticket.ariaLabel">
      <p class="bg-green-700 text-neutral-50 px-3 py-1 text-12 uppercase tracking-wider font-medium">{{ i18n.ui().ticket.header }}</p>
      <p class="px-4 py-3 sm:py-4 text-12 font-medium">{{ status }}</p>
    </aside>
  `,
})
export class TicketCdiComponent {
  protected readonly i18n = inject(I18nService);

  @Input({ required: true }) status!: string;
}
