import { Component, DestroyRef, ElementRef, afterNextRender, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../services/i18n.service';
import { ProjectSection } from './project-views';

/** Sommaire qui suit la lecture : apparaît à la première section, disparaît aux livrables. */
@Component({
  selector: 'app-section-follow',
  standalone: true,
  imports: [RouterLink],
  host: { class: 'sticky top-3 md:top-[84px] z-30 h-0 -mt-24 block' },
  template: `
    <nav [attr.aria-label]="i18n.ui().projectDetail.tocFollow"
      class="mr-16 md:mr-0 rounded-full bg-background shadow-card overflow-hidden transition-[opacity,visibility] duration-300"
      [class]="current() ? '' : 'opacity-0 invisible'">
      <ol class="section-follow relative flex gap-6 px-6 m-0 list-none overflow-x-auto">
        @for (s of sections(); track s.id) {
        <li class="shrink-0">
          <a routerLink="./" [fragment]="s.id" [attr.aria-current]="s.id === current() ? 'true' : null"
            class="flex items-center min-h-touch hover:text-text-accent">
            <span [class]="s.id === current() ? (s.title.length > 16 ? 'pen-wave pen-long' : 'pen-wave') : ''">{{ s.title }}</span>
          </a>
        </li>
        }
      </ol>
    </nav>
  `,
})
export class SectionFollowComponent {
  readonly sections = input.required<ProjectSection[]>();
  protected readonly i18n = inject(I18nService);
  protected readonly current = signal('');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const follow = () => this.follow();
      addEventListener('scroll', follow, { passive: true });
      destroyRef.onDestroy(() => removeEventListener('scroll', follow));
      follow();
    });
  }

  /** Section en cours : la dernière dont le titre a passé le premier tiers de l'écran */
  private follow(): void {
    const passed = (id: string) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight / 3;
    const last = this.sections().filter((s) => passed(s.id)).at(-1);
    const current = last && !passed('project-deliverables-title') ? last.id : '';
    if (current === this.current()) return;
    this.current.set(current);

    // Garde le titre en cours visible dans la barre, sans faire bouger la page
    const list = this.host.nativeElement.querySelector('ol');
    const item = list?.children[this.sections().findIndex((s) => s.id === current)] as HTMLElement | undefined;
    if (list && item) list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: 'smooth' });
  }
}
