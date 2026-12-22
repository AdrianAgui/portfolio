import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { Project } from './project.interface';
import { projects } from './projects';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ProjectsComponent {
  projects: Project[] = [];

  constructor() {
    this.projects = projects;
  }
}
