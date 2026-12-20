import { Component, computed, inject, signal } from '@angular/core';
import { HighlightComponent } from '../../components/highlight/highlight.component';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [HighlightComponent],
  templateUrl: './about.component.html',
})
export class AboutComponent {
  protected readonly i18n = inject(I18nService);

  protected readonly email = 'selena.boullee@gmail.com';
  protected readonly linkedin = 'https://www.linkedin.com/in/s%C3%A9l%C3%A8na-boull%C3%A9e-8437bb237';
  protected readonly gameUrl = 'https://hypocrate-code.github.io/Dernier_Choix/';

  /** Objets du jeu (illustrations de Dernier Choix) */
  protected readonly memories = [
    { file: 'boite-musique', name: 'music box', tilt: '-rotate-6' },
    { file: 'pull', name: 'old sweatshirt', tilt: 'rotate-3' },
    { file: 'maneki', name: 'lucky cat', tilt: '-rotate-3' },
    { file: 'dessin', name: 'childhood drawing', tilt: 'rotate-6' },
    { file: 'fauteuil', name: 'armchair', tilt: '-rotate-2' },
  ];
  protected readonly gone = signal<ReadonlySet<string>>(new Set());
  protected readonly verdict = computed(() => {
    const n = this.gone().size;
    if (n === 0) return 'Which ones could you let go of?';
    if (n === this.memories.length) return 'All of them? Really?';
    return `${n} gone, ${this.memories.length - n} left. Still easy?`;
  });

  protected toggle(file: string): void {
    this.gone.update((gone) => {
      const next = new Set(gone);
      if (!next.delete(file)) next.add(file);
      return next;
    });
  }

  protected readonly methods = [
    { title: 'Audits, grounded in reality', text: 'I like starting by auditing what already exists: with users whenever possible, and when access is limited, by pairing heuristic reviews with whatever real signals the team has (data, feedback, support tickets).' },
    { title: 'Exploring the problem space', text: 'Before jumping to solutions, I spend time understanding the mess: behaviors, edge cases, and what’s actually blocking people.' },
    { title: 'Challenging the brief', text: 'Sometimes the first question asked isn’t the right one. I’d rather gently push back early than spend weeks polishing a solution to the wrong problem.' },
  ];

  protected readonly learning = [
    { title: 'AI & No-Code', text: 'Keeping a close eye on AI tools and diving deep into no-code to prototype faster and automate the boring stuff.' },
    { title: 'Product Strategy & Roadmaps', text: 'Learning the strategic frameworks that tie UX decisions directly to product vision.' },
    { title: 'Cognitive Science', text: 'Refreshing how memory, habits, and biases shape the choices we make.' },
    { title: 'Mandarin', text: 'Slowly building up my Chinese, one character and sentence pattern at a time.' },
  ];

  protected readonly toolkit = [
    { title: 'Research & Strategy', items: ['UX Audits', 'Usability Testing', 'Problem Framing', 'Workshops', 'Data & Feedback Synthesis'] },
    { title: 'Design & Systems', items: ['Figma', 'Design Systems', 'Tokens & Components', 'Prototyping', 'Motion'] },
    { title: 'Build & Tech', items: ['Angular', 'Tailwind CSS', 'HTML/CSS', 'Laravel', 'No-Code', 'AI Workflows'] },
  ];

  protected readonly story = [
    { title: 'The problem', text: 'You need a Product Designer who gets users and speaks dev.', tilt: '-rotate-1' },
    { title: 'The plot twist', text: 'You land on a portfolio with a black cat and a memory-box game.', tilt: 'rotate-1' },
    { title: 'The audit', text: 'We talk about your real product blockers (not just button colors).', tilt: '-rotate-1' },
    { title: 'The outcome', text: '((You hire me.)) Everyone sleeps better.', tilt: 'rotate-1' },
  ];
}