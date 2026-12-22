import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { faCode, faLink } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { Project } from '../../data/projects';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-project-card',
  imports: [Icon, NgOptimizedImage, TranslatePipe],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss'
})
export class ProjectCard {
  readonly project = input.required<Project>();

  protected readonly title = inject(TranslateService).translate(() => `projects.${this.project().id}.title`);

  protected readonly links = computed(() => {
    const { demo, frontend, backend } = this.project();
    return [
      { label: 'projects.buttons.visit', url: demo, icon: faLink },
      { label: 'projects.buttons.frontend', url: frontend, icon: faCode },
      { label: 'projects.buttons.backend', url: backend, icon: faCode }
    ].filter((link) => link.url);
  });
}
