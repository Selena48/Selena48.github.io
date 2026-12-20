import { Component, Input, inject } from '@angular/core';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-ticket-cdi',
  standalone: true,
  template: `
    <aside
      class="ticket-cdi relative bg-surface text-text-primary border border-border-accent rounded-card shadow-card overflow-hidden max-w-full"
      [attr.aria-label]="i18n.ui().ticket.ariaLabel"
    >
      <div class="bg-surface-accent border-b border-border-accent px-4 py-1">
        <span class="text-12 uppercase tracking-wider font-semibold text-text-accent">
          {{ i18n.ui().ticket.header }}
        </span>
      </div>

      <div class="relative px-4 py-3 flex flex-col gap-1">
        <span
          aria-hidden="true"
          class="hidden sm:block absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border border-border-accent"
        ></span>
        <span
          aria-hidden="true"
          class="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border border-border-accent"
        ></span>

        <p class="font-semibold">
          {{ status }}
        </p>
        <p class="text-12 text-text-secondary">
          {{ locations }}
        </p>
      </div>
    </aside>
  `,
})
export class TicketCdiComponent {
  protected readonly i18n = inject(I18nService);

  @Input({ required: true }) status!: string;
  @Input({ required: true }) locations!: string;
}
