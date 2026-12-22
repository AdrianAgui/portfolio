import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { DEGREES } from '../../data/experience';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-studies',
  imports: [SectionHeading, TranslatePipe],
  templateUrl: './studies.html',
  styleUrl: './studies.scss'
})
export class Studies {
  protected readonly degrees = DEGREES;
}
