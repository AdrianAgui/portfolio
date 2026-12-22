import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { PROJECTS } from '../../data/projects';
import { Wave } from '../../shared/wave/wave';
import { ProjectCard } from './project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard, TranslatePipe, Wave],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  protected readonly projects = PROJECTS;
}
