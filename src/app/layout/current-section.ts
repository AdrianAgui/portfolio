import { afterNextRender, DestroyRef, DOCUMENT, inject, Injectable, signal } from '@angular/core';

/** Knows which section is in the middle of the screen, to mark it in the menus. */
@Injectable({ providedIn: 'root' })
export class CurrentSection {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly current = signal('');

  /** Id of the section. */
  readonly id = this.current.asReadonly();

  constructor() {
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => entries.filter((entry) => entry.isIntersecting).forEach((entry) => this.current.set(entry.target.id)),
        { rootMargin: '-50% 0px' }
      );
      this.document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
