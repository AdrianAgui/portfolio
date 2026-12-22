import { Component, computed, input } from '@angular/core';
import { SimpleIcon } from 'simple-icons';

const FULL = '0 0 24 24';

/** Logo of a technology, in the text color. */
@Component({
  selector: 'app-brand-icon',
  template: `
    <svg aria-hidden="true" [attr.viewBox]="crop() ?? full" [style.width.em]="size().width" [style.height.em]="size().height">
      <path fill="currentColor" stroke="currentColor" [attr.stroke-width]="crop() ? 0.3 : 0" [attr.d]="icon().path" />
    </svg>
  `,
  styles: `
    :host,
    svg {
      display: block;
    }
  `
})
export class BrandIcon {
  readonly icon = input.required<SimpleIcon>();
  /** Part of the logo to show, as a viewBox, for logos too small and thin to read whole. They also get a bit bolder. */
  readonly crop = input<string>();

  protected readonly full = FULL;

  /** Wide crops keep the area of a square icon, so every logo has the same visual weight. */
  protected readonly size = computed(() => {
    const [, , width, height] = (this.crop() ?? FULL).split(' ').map(Number);
    const ratio = Math.sqrt(width / height);
    return { width: ratio, height: 1 / ratio };
  });
}
