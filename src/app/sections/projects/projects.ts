import { Component } from '@angular/core';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { GITHUB_URL } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { Icon } from '../../shared/icon/icon';
import { SectionHeading } from '../../shared/section-heading/section-heading';
import { ProjectCard } from './project-card';

@Component({
  selector: 'app-projects',
  imports: [Icon, ProjectCard, SectionHeading, TranslatePipe],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  protected readonly projects = PROJECTS;
  protected readonly github = GITHUB_URL;
  protected readonly faArrowRight = faArrowRight;
}
