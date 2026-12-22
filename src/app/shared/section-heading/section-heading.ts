import { Component, computed, input } from '@angular/core';

import { SECTION_ICONS, SectionIcon } from './section-icons';

@Component({
  selector: 'app-section-heading',
  template: `
    <svg aria-hidden="true" viewBox="0 0 256 256">
      <path [attr.d]="paths().tone" opacity="0.3" />
      <path [attr.d]="paths().line" />
    </svg>
    <h2 [id]="icon() + '-title'">{{ text() }}</h2>
    @if (intro()) {
      <p>{{ intro() }}</p>
    }
  `,
  styleUrl: './section-heading.scss'
})
export class SectionHeading {
  /** Same word as the id of the section, whose accessible name is this heading. */
  readonly icon = input.required<SectionIcon>();
  readonly text = input.required<string>();
  /** One line beside the heading on wide screens, and under it on the rest. */
  readonly intro = input<string>();

  protected readonly paths = computed(() => SECTION_ICONS[this.icon()]);
}
