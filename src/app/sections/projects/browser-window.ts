import { Component, computed, input } from '@angular/core';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { Project } from '../../data/projects';
import { Icon } from '../../shared/icon/icon';

/**
 * Screenshot of a project inside a browser window, which opens the demo or, without one, the code.
 * The address and the label tell which, because the window looks like a live site.
 * The link is only for the mouse: the first button of the project goes to the same place, and one stop is enough.
 * A plain image: NgOptimizedImage would ask to preload it for visitors who land on this section.
 */
@Component({
  selector: 'app-browser-window',
  imports: [Icon, TranslatePipe],
  template: `
    <div class="bar" aria-hidden="true">
      <i></i><i></i><i></i>
      <span class="address">
        @if (!project().demo) {
          <app-icon [icon]="faGithub" />
        }
        {{ address() }}
      </span>
    </div>
    <img
      fetchpriority="low"
      [loading]="eager() ? 'eager' : 'lazy'"
      [src]="project().image.src"
      [width]="project().image.width"
      [height]="project().image.height"
      [alt]="'projects.' + project().id + '.image' | translate"
    />
    <a [href]="url()" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
      <span class="label">
        <app-icon [icon]="project().demo ? faArrowUpRightFromSquare : faGithub" />
        {{ (project().demo ? 'projects.buttons.visit' : 'projects.code') | translate }}
      </span>
    </a>
  `,
  styleUrl: './browser-window.scss'
})
export class BrowserWindow {
  readonly project = input.required<Project>();
  /** For the first screenshots, the biggest things on the screen for those who land on this section. */
  readonly eager = input(false);

  protected readonly faArrowUpRightFromSquare = faArrowUpRightFromSquare;
  protected readonly faGithub = faGithub;
  protected readonly url = computed(() => this.project().demo ?? this.project().frontend);
  /** The domain of the demo, or the owner and the name of the repository. */
  protected readonly address = computed(() => this.url().replace(/^https:\/\/(github\.com\/)?/, ''));
}
