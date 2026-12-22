import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { MAIN_SKILLS, OTHER_SKILLS } from '../../data/skills';
import { Tooltip } from '../../shared/tooltip/tooltip';
import { Wave } from '../../shared/wave/wave';

@Component({
  selector: 'app-skills',
  imports: [Tooltip, TranslatePipe, Wave],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {
  /** Each id is a key under `skills` in the translation files. */
  protected readonly groups = [
    { id: 'main', skills: MAIN_SKILLS },
    { id: 'other', skills: OTHER_SKILLS }
  ];
}
