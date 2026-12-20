import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { getProjectBySlug, getProjects } from '../../data/projets';
import { ProjectData } from '../../data/projets/project.model';
import { I18nService } from '../../services/i18n.service';
import { NgComponentOutlet } from '@angular/common';
import { ProjectDeliverablesComponent } from './project-deliverables.component';
import { ProjectBriefComponent } from './project-brief.component';
import { SectionFollowComponent } from './section-follow.component';
import { DEFAULT_VIEW, PROJECT_VIEWS } from './project-views';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [
    RouterLink,
    NgComponentOutlet,
    ProjectBriefComponent,
    ProjectDeliverablesComponent,
    SectionFollowComponent,
  ],
  templateUrl: './project-detail.component.html',

})
export class ProjectDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly i18n = inject(I18nService);
  protected readonly view = computed(() => PROJECT_VIEWS[this.project()?.slug ?? ''] ?? DEFAULT_VIEW);
  protected readonly sections = computed(() => {
    const project = this.project();
    return project ? (this.view().sections?.(project) ?? []) : [];
  });
  protected readonly viewInputs = computed(() => ({ project: this.project() }));

  private readonly slug = signal<string | null>(this.route.snapshot.paramMap.get('slug'));

  protected readonly project = computed<ProjectData | undefined>(() =>
    getProjectBySlug(this.slug(), this.i18n.lang())
  );

  protected readonly nextProject = computed<ProjectData | undefined>(() => {
    const current = this.project();
    if (!current) {
      return undefined;
    }
    const list = getProjects(this.i18n.lang());
    const index = list.findIndex((item) => item.slug === current.slug);
    if (index === -1) {
      return undefined;
    }
    return list[(index + 1) % list.length];
  });
  protected getInitials(author: string): string {
    return author
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }

  ngOnInit(): void {
    const sub = this.route.paramMap.subscribe((params) => {
      this.slug.set(params.get('slug'));
    });
    this.destroyRef.onDestroy(() => sub.unsubscribe());
  }
}
