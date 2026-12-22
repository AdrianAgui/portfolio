import { Component, computed, inject, input } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { Project } from '../../data/projects';

/** Buttons to open the project and its source code. */
@Component({
  selector: 'app-project-links',
  imports: [TranslatePipe],
  template: `
    @for (link of links(); track link.label) {
      @let text = 'projects.buttons.' + link.label | translate;
      <a [href]="link.url" [class.main]="link.main" [attr.aria-label]="text + ', ' + title()" target="_blank" rel="noopener">
        {{ text }}
      </a>
    }
  `,
  styleUrl: './project-links.scss'
})
export class ProjectLinks {
  readonly project = input.required<Project>();

  protected readonly title = inject(TranslateService).translate(() => `projects.${this.project().id}.title`);

  protected readonly links = computed(() => {
    const { demo, frontend, backend } = this.project();
    return [
      { label: 'visit', url: demo, main: true },
      { label: backend ? 'frontend' : 'source', url: frontend, main: false },
      { label: 'backend', url: backend, main: false }
    ].filter((link) => link.url);
  });
}
