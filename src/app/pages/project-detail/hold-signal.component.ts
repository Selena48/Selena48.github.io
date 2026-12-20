import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { HoldTexts } from '../../data/projets/lightcrowd.model';

type HoldState = 'idle' | 'holding' | 'early' | 'sent';

const HOLD_MS = 2000;
const SIGNAL_MS = 5000;

/** Le geste d'alerte de LightCrowd, à essayer : 2 secondes d'appui, puis la lumière rouge. */
@Component({
  selector: 'app-hold-signal',
  standalone: true,
  host: { class: 'flex items-center gap-4 py-2' },
  template: `
    <button type="button" class="hold" [attr.data-state]="state()" [attr.aria-label]="texts().label"
      (pointerdown)="onPointer($event)" (pointerup)="release()" (pointercancel)="release()"
      (keydown.space)="onKey($event)" (keydown.enter)="onKey($event)" (keyup.space)="release()" (keyup.enter)="release()" (blur)="release()"
      (click)="onClick($event)" (contextmenu)="$event.preventDefault()">
      <div class="w-20 h-auto">
        <svg aria-hidden="true" viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="44" class="hold-track" />
          <circle cx="48" cy="48" r="44" pathLength="100" class="hold-progress" />
        </svg>
      </div>
      <span aria-hidden="true" class="hold-light"></span>
    </button>
    <p class="min-h-12 flex items-center" aria-live="polite">{{ texts()[state()] }}</p>
  `,
})
export class HoldSignalComponent {
  readonly texts = input.required<HoldTexts>();
  protected readonly state = signal<HoldState>('idle');
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected press(): void {
    if (this.state() === 'sent' || this.state() === 'holding') return;
    this.state.set('holding');
    this.timer = setTimeout(() => this.send(), HOLD_MS);
  }

  protected release(): void {
    if (this.state() !== 'holding') return;
    clearTimeout(this.timer);
    this.state.set('early');
  }

  /** Le doigt peut glisser un peu : le bouton garde l'appui jusqu'au relâchement */
  protected onPointer(event: PointerEvent): void {
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.press();
  }

  protected onKey(event: Event): void {
    event.preventDefault();
    this.press();
  }

  /** Lecteur d'écran : clic sans pointeur, l'appui long n'est pas possible */
  protected onClick(event: MouseEvent): void {
    if (event.detail === 0 && this.state() !== 'sent') this.send();
  }

  private send(): void {
    clearTimeout(this.timer);
    this.state.set('sent');
    navigator.vibrate?.([200, 100, 200]);
    this.timer = setTimeout(() => this.state.set('idle'), SIGNAL_MS);
  }
}
