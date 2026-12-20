import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../services/i18n.service';
import { TicketCdiComponent } from '../ticket-cdi/ticket-cdi.component';

type Folder = 'me' | 'next' | 'how';

/** Collage de l'accueil : chaque dossier sort son contenu (positions en % issues de Figma). */
@Component({
  selector: 'app-folder-stage',
  standalone: true,
  imports: [RouterLink, TicketCdiComponent],
  host: { class: 'relative block w-full max-w-[460px] aspect-[460/420]' },
  template: `
    @let t = i18n.ui().home;

    <div id="folder-content" aria-live="polite">
      @switch (open()) {
      @case ('me') {
      <div class="absolute inset-0" [class.folder-pop]="touched()">
        <img src="assets/home/portrait.png" [alt]="t.portraitAlt" width="470" height="542" class="absolute left-[22.5%] top-[5.7%] w-[51%] h-auto" />
        <img src="assets/home/kaki.svg" alt="" class="absolute left-[21%] top-[4.7%] w-[15.6%] h-auto rotate-5" />
        <img src="assets/home/chat.svg" alt="" class="absolute left-[67.2%] top-[46.7%] w-[17.4%] h-auto rotate-13" />
        <img src="assets/home/fleur.svg" alt="" class="absolute left-[67.2%] top-[27%] w-[16%] h-auto rotate-63" />
        <img src="assets/home/caractere.svg" alt="" class="absolute left-[3.8%] top-[26.6%] w-[26.7%] h-auto" />
        <img src="assets/home/etoile-1.svg" alt="" class="absolute left-[12%] top-[12.3%] w-[6.7%] h-auto -rotate-19" />
        <img src="assets/home/etoile-2.svg" alt="" class="absolute left-[83.4%] top-[42.2%] w-[6.7%] h-auto rotate-8" />
        <a routerLink="/about" class="folder-link left-[60%] top-[8%] rotate-7">{{ t.keepDesigning }}</a>
      </div>
      }
      @case ('next') {
      <div class="absolute inset-0" [class.folder-pop]="touched()">
        <img src="assets/home/selena-2.jpeg" [alt]="t.portraitAlt" width="720" height="618" class="folder-oval left-[18.5%] top-[8%] w-[54%] h-[50%] object-cover border-8 border-green-300" />
        <app-ticket-cdi class="absolute left-[34%] top-[43%] w-[64%] sm:left-[49%] sm:top-[43.5%] sm:w-[50%] rotate-4" [status]="t.lookingForCdi" />
        <img src="assets/home/taiwan.svg" alt="" class="absolute left-[6%] top-[17%] w-[24.4%] h-auto" />
        <p class="absolute left-0 top-[49.5%] flex items-end gap-1 text-14 sm:text-18 font-medium rotate-3">
          <img src="assets/home/punaise.svg" alt="" class="w-3 sm:w-4 h-auto" />{{ t.folders.taiwan }}
        </p>
        <img src="assets/home/paris.svg" alt="" class="absolute left-[64%] top-[5%] w-[34%] h-auto" />
        <p class="absolute left-[64%] top-[2%] flex items-end gap-1 text-14 sm:text-18 font-medium -rotate-10">
          <img src="assets/home/punaise.svg" alt="" class="w-3 sm:w-4 h-auto" />{{ t.folders.paris }}
        </p>
      </div>
      }
      @case ('how') {
      <div class="absolute inset-0" [class.folder-pop]="touched()">
        <img src="assets/home/selena-3.jpeg" [alt]="t.folders.howAlt" width="1600" height="1298" class="folder-oval left-[23%] top-[3%] w-[54%] h-[50%] object-cover border-8 border-accent-red-shade" />
      </div>
      <ul class="absolute inset-0" [class.folder-pop]="touched()">
        @for (p of postIts; track p.id) {
        <li class="absolute w-[24%] sm:w-[21%] aspect-[5/4] flex flex-col items-center justify-center px-1 text-center text-12 tracking-tight font-medium text-neutral-900 shadow-card" [class]="p.place">
          <!-- Ruban adhésif -->
          <span aria-hidden="true" class="absolute -top-2 left-[30%] w-[40%] h-3 -rotate-3 opacity-70" [class]="p.tape"></span>
          {{ t.folders.skills[p.id] }}
          @if (p.id === 'audit') { <span class="font-normal">{{ t.folders.claudeSkill }}</span> }
        </li>
        }
      </ul>
      }
      }
    </div>

    <!-- Flèche : du dossier ouvert vers son contenu -->
    <svg aria-hidden="true" viewBox="0 0 56 67" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
      class="absolute w-[11.5%] h-auto text-text-secondary transition-[left,top,rotate,scale] duration-300" [class]="arrow()">
      <path d="M54.3 64.9C48 63.8 30 61 29.500 51.300C29.300 47.200 31.300 41.500 34.700 38.900C41.900 33.300 53.900 40.800 44 47.600C38.400 51.500 30.400 48.400 24.800 46C16.500 42.700 12.600 36.200 9.100 28.300C7.400 24.400 3.500 4.300 4.700 4.900M3.700 3.400C4.900 4 13.900 9.300 12.900 8.600C11.500 7.500 10 6.600 8.900 5.400C7.400 4 5.700 2.900 4.500 1.400C3.400 0 1.300 9 1.300 10.600" />
    </svg>

    <div role="group" [attr.aria-label]="t.folders.label">
      @for (f of folders; track f.id) {
      <button type="button" class="folder" [class]="f.place" aria-controls="folder-content" [attr.aria-pressed]="open() === f.id" (click)="show(f.id)">
        <img [src]="'assets/home/dossier-' + f.color + '.svg'" alt="" class="w-full h-auto" />
        <span class="absolute inset-x-0 bottom-[20%] pl-[4%] sm:pl-[8%] text-12 tracking-tight sm:tracking-normal font-medium whitespace-nowrap text-neutral-900 text-center">{{ t.folders[f.id] }}</span>
      </button>
      }
    </div>

    @if (!touched()) {
    <span aria-hidden="true" class="absolute right-0 top-[94%] flex items-center gap-1 text-18 font-medium pointer-events-none">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 3l16 7-7 2-3 8z" /></svg>
      {{ t.folders.click }}
    </span>
    }
  `,
})
export class FolderStageComponent {
  protected readonly i18n = inject(I18nService);

  protected readonly folders: { id: Folder; color: string; place: string }[] = [
    { id: 'me', color: 'yellow', place: 'left-[8.2%] top-[65%] -rotate-4' },
    { id: 'next', color: 'green', place: 'left-[37%] top-[75.8%] -rotate-1' },
    { id: 'how', color: 'red', place: 'left-[65.6%] top-[73.3%] rotate-6' },
  ];

  protected readonly postIts = [
    { id: 'audit', place: 'left-[2%] top-[2%] bg-yellow-200 -rotate-6', tape: 'bg-yellow-600' },
    { id: 'system', place: 'left-[75%] top-[3%] bg-green-200 rotate-5', tape: 'bg-green-500' },
    { id: 'dev', place: 'left-0 top-[26%] bg-blue-100 rotate-4', tape: 'bg-blue-500' },
    { id: 'research', place: 'left-[76%] top-[33%] bg-yellow-300 -rotate-4', tape: 'bg-yellow-600' },
    { id: 'claude', place: 'left-[18%] top-[44%] bg-green-100 rotate-2', tape: 'bg-green-500' },
    { id: 'facilitation', place: 'left-[47%] top-[48%] bg-red-200 -rotate-3', tape: 'bg-red-500' },
  ] as const;

  protected readonly open = signal<Folder>('me');
  /** Rien ne bouge tant qu'on n'a pas cliqué */
  protected readonly touched = signal(false);
  protected readonly arrow = computed(
    () => ({ me: 'left-[15.5%] top-[52%] rotate-83', next: 'left-[42%] top-[63%] scale-70 rotate-30 max-sm:opacity-0', how: 'left-[74%] top-[56%] -rotate-50 -scale-x-100' })[this.open()]
  );

  protected show(folder: Folder): void {
    this.touched.set(true);
    this.open.set(folder);
  }
}
