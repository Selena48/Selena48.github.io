import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getProfile } from '../../data/profile';
import { I18nService } from '../../services/i18n.service';
import { TicketCdiComponent } from '../ticket-cdi/ticket-cdi.component';

type Folder = 'me' | 'next' | 'fun';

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
        <img src="assets/home/kaki.png" alt="" class="absolute left-[21%] top-[4.7%] w-[15.6%] h-auto rotate-5" />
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
        <div class="folder-oval">
          <!-- Trajet en pointillé entre les deux villes -->
          <svg aria-hidden="true" viewBox="0 0 280 200" fill="none" class="size-full text-text-accent">
            <path d="M84 24C112 8 170 7 198 20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 8" />
          </svg>
        </div>
        <!-- Les deux villes posées sur le ticket -->
        <img src="assets/home/paris.svg" alt="" class="absolute left-[28%] top-[11%] w-[9%] h-auto" />
        <img src="assets/home/taiwan.svg" alt="" class="absolute left-[62%] top-[9.5%] w-[9%] h-auto" />
        <app-ticket-cdi class="absolute left-[12%] top-[28%] w-[76%] -rotate-2" [status]="t.lookingForCdi" [locations]="profile().locations" />
        <a routerLink="./" fragment="contact" class="folder-link left-[66%] top-[2%] rotate-7">{{ t.contactMe }}</a>
      </div>
      }
      @case ('fun') {
      <div class="absolute inset-0" [class.folder-pop]="touched()">
        <div class="folder-oval"></div>
        <img src="assets/about/dessin.svg" alt="" class="absolute left-[34%] top-[10%] w-[33%] h-auto -rotate-3" />
        <img src="assets/about/boite-musique.svg" alt="" class="absolute left-[23%] top-[18%] w-[9%] h-auto -rotate-6" />
        <img src="assets/about/maneki.svg" alt="" class="absolute left-[70%] top-[27%] w-[17%] h-auto rotate-8" />
        <img src="assets/about/pull.svg" alt="" class="absolute left-[8%] top-[41%] w-[21%] h-auto -rotate-8" />
        <p class="absolute left-[32%] top-[37%] w-[36%] text-12 sm:text-17 text-center">{{ t.folders.funText }}</p>
        <a href="https://hypocrate-code.github.io/Dernier_Choix/" target="_blank" rel="noopener" class="folder-link left-[62%] top-[3%] rotate-7">
          {{ t.folders.funCta }} <span class="sr-only">{{ i18n.ui().common.newTab }}</span></a>
      </div>
      }
      }
    </div>

    <!-- Flèche : du dossier ouvert vers son contenu -->
    <svg aria-hidden="true" viewBox="0 0 56 67" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
      class="absolute w-[11.5%] h-auto text-text-secondary transition-[left,top,rotate] duration-300" [class]="arrow()">
      <path d="M54.3 64.9C48 63.8 30 61 29.500 51.300C29.300 47.200 31.300 41.500 34.700 38.900C41.900 33.300 53.900 40.800 44 47.600C38.400 51.500 30.400 48.400 24.800 46C16.500 42.700 12.600 36.200 9.100 28.300C7.400 24.400 3.500 4.300 4.700 4.900M3.700 3.400C4.900 4 13.900 9.300 12.900 8.600C11.500 7.500 10 6.600 8.900 5.400C7.400 4 5.700 2.900 4.500 1.400C3.400 0 1.300 9 1.300 10.600" />
    </svg>

    <div role="group" [attr.aria-label]="t.folders.label">
      @for (f of folders; track f.id) {
      <button type="button" class="folder" [class]="f.place" aria-controls="folder-content" [attr.aria-pressed]="open() === f.id" (click)="show(f.id)">
        <img [src]="'assets/home/dossier-' + f.color + '.svg'" alt="" class="w-full h-auto" />
        <span class="absolute inset-x-0 bottom-[10%] pl-[8%] text-12 sm:text-14 font-medium whitespace-nowrap text-neutral-900 text-center">{{ t.folders[f.id] }}</span>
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
  protected readonly profile = computed(() => getProfile(this.i18n.lang()));

  protected readonly folders: { id: Folder; color: string; place: string }[] = [
    { id: 'me', color: 'yellow', place: 'left-[8.2%] top-[65%] -rotate-4' },
    { id: 'next', color: 'green', place: 'left-[37%] top-[75.8%] -rotate-1' },
    { id: 'fun', color: 'red', place: 'left-[65.6%] top-[73.3%] rotate-6' },
  ];

  protected readonly open = signal<Folder>('me');
  /** Rien ne bouge tant qu'on n'a pas cliqué */
  protected readonly touched = signal(false);
  protected readonly arrow = computed(
    () => ({ me: 'left-[15.5%] top-[52%] rotate-83', next: 'opacity-0', fun: 'left-[70%] top-[57%] rotate-10' })[this.open()]
  );

  protected show(folder: Folder): void {
    this.touched.set(true);
    this.open.set(folder);
  }
}
