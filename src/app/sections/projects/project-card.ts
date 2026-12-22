import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { Project } from '../../data/projects';
import { Chip } from '../../shared/chip/chip';
import { BrowserWindow } from './browser-window';
import { ProjectLinks } from './project-links';

@Component({
  selector: 'app-project-card',
  imports: [BrowserWindow, Chip, ProjectLinks, TranslatePipe],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss'
})
export class ProjectCard {
  readonly project = input.required<Project>();
  /** Loads the screenshot from the start. */
  readonly eager = input(false);
}
