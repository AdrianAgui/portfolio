import { Component, computed, input } from '@angular/core';
import { IconDefinition } from '@fortawesome/free-solid-svg-icons';

/** Renders Font Awesome icon data without shipping the Font Awesome runtime. */
@Component({
  selector: 'app-icon',
  template: `
    <svg aria-hidden="true" [attr.viewBox]="viewBox()">
      <path fill="currentColor" [attr.d]="path()" />
    </svg>
  `,
  styles: `
    svg {
      display: inline-block;
      width: 1.25em;
      height: 1em;
      overflow: visible;
      vertical-align: -0.125em;
    }
  `
})
export class Icon {
  readonly icon = input.required<IconDefinition>();

  protected readonly viewBox = computed(() => {
    const [width, height] = this.icon().icon;
    return `0 0 ${width} ${height}`;
  });

  protected readonly path = computed(() => {
    const path = this.icon().icon[4];
    return typeof path === 'string' ? path : path.join(' ');
  });
}
