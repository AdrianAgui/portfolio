import { computed, Directive, DOCUMENT, inject, input, output } from '@angular/core';

/**
 * Link to a section of the page, by id.
 * A bare `#id` would resolve against <base href>, which drops the query string and reloads the page.
 */
@Directive({
  selector: 'a[appSectionLink]',
  host: { '[href]': 'href()', '(click)': 'followed.emit()' }
})
export class SectionLink {
  private readonly page = inject(DOCUMENT).location.href.split('#')[0];

  readonly id = input.required<string>({ alias: 'appSectionLink' });

  readonly followed = output<void>();

  protected readonly href = computed(() => `${this.page}#${this.id()}`);
}
