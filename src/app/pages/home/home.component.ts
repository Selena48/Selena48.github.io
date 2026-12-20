import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { FolderStageComponent } from '../../components/folder-stage/folder-stage.component';
import { getProfile } from '../../data/profile';
import { getProjects } from '../../data/projets';
import { ProjectRecommendation } from '../../data/projets/project.model';
import { I18nService } from '../../services/i18n.service';
import { NgTemplateOutlet, CommonModule, NgClass, isPlatformBrowser } from '@angular/common';
import { signal, viewChild, ElementRef, PLATFORM_ID } from '@angular/core';

/** Le cadre du titre ne se dessine qu'à la première arrivée sur l'accueil */
let frameDrawn = false;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    FolderStageComponent,
    ProjectCardComponent,
    NgClass,
    NgTemplateOutlet,
    CommonModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  /** Page pré-générée : le cadre attend que le site soit prêt pour se dessiner */
  protected readonly frame = !isPlatformBrowser(inject(PLATFORM_ID)) ? 'figma-wait' : frameDrawn ? '' : 'figma-draw';

  constructor() {
    if (this.frame === 'figma-draw') frameDrawn = true;
  }

  protected readonly i18n = inject(I18nService);
  protected readonly profile = computed(() => getProfile(this.i18n.lang()));
  protected readonly projects = computed(() => getProjects(this.i18n.lang()));
  protected readonly recommendations = computed<ProjectRecommendation[]>(() =>
    this.projects()
      .map((project) => project.recommandation)
      .filter((rec): rec is ProjectRecommendation => Boolean(rec))
  );

  protected getInitials(author: string): string {
    return author
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }
  private readonly noteDialog = viewChild<ElementRef<HTMLDialogElement>>('noteDialog');
  protected readonly activeNote = signal<{ note: string; trombone: string } | null>(null);

  protected openNote(note: string, trombone: string): void {
    this.activeNote.set({ note, trombone });
    this.noteDialog()?.nativeElement.showModal();
  }

  protected onDialogClick(event: MouseEvent): void {
    // clic sur le fond (le dialog lui-même) = fermer
    const dialog = event.target as HTMLDialogElement;
    if (dialog.tagName === 'DIALOG') dialog.close();
  }
}
