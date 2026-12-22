import { Component, input } from '@angular/core';
import { SimpleIcon } from 'simple-icons';

import { BrandIcon } from '../brand-icon/brand-icon';

/** Label for a technology, with or without its logo. Each block sets the `--chip-*` colors, see styles.scss. */
@Component({
  selector: 'app-chip',
  imports: [BrandIcon],
  template: `
    @if (icon(); as icon) {
      <app-brand-icon [icon]="icon" />
    }
    <ng-content />
  `,
  styleUrl: './chip.scss',
  host: { '[style.--brand]': 'color()' }
})
export class Chip {
  readonly icon = input<SimpleIcon>();
  /** Brand color of the logo. Without it, the logo takes the text color. */
  readonly color = input<string>();
}
