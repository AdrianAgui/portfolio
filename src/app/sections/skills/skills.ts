import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { FEATURED_SKILLS, SKILL_GROUPS } from '../../data/skills';
import { BrandIcon } from '../../shared/brand-icon/brand-icon';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-skills',
  imports: [BrandIcon, SectionHeading, TranslatePipe],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {
  protected readonly featured = FEATURED_SKILLS;
  protected readonly groups = SKILL_GROUPS;
}
