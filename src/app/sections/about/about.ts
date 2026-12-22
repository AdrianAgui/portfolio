import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { SectionHeading } from '../../shared/section-heading/section-heading';
import { ABOUT_ICONS, AboutPoint } from './about-icons';

@Component({
  selector: 'app-about',
  imports: [SectionHeading, TranslatePipe],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  protected readonly icons = ABOUT_ICONS;
  protected readonly points: readonly AboutPoint[] = ['today', 'curiosity', 'ai', 'ownership'];
}
