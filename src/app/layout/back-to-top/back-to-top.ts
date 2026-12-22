import { Component, DOCUMENT, inject, input, signal } from '@angular/core';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { Icon } from '../../shared/icon/icon';
import { SectionLink } from '../../shared/section-link/section-link';

/** Ignores the small jumps of a finger resting on the screen. */
const MIN_DISTANCE = 8;
/** The footer has its own button, so the floating one leaves when it comes into view. */
const FOOTER_HEIGHT = 80;

@Component({
  selector: 'app-back-to-top',
  imports: [Icon, SectionLink, TranslatePipe],
  templateUrl: './back-to-top.html',
  styleUrl: './back-to-top.scss',
  host: { '(window:scroll)': 'onScroll()' }
})
export class BackToTop {
  private readonly document = inject(DOCUMENT);
  private readonly window = this.document.defaultView;
  private readonly root = this.document.documentElement;
  private lastPosition = 0;

  /** Stays in its place, always visible. */
  readonly inFooter = input(false);

  protected readonly faArrowUp = faArrowUp;
  /** Floating, only while going up and far from both ends: reading down, it would just cover the text. */
  protected readonly isVisible = signal(false);

  protected onScroll(): void {
    const { scrollY = 0, innerHeight = 0 } = this.window ?? {};
    if (Math.abs(scrollY - this.lastPosition) < MIN_DISTANCE && scrollY > innerHeight) {
      return;
    }
    const isAtEnd = scrollY + innerHeight > this.root.scrollHeight - FOOTER_HEIGHT;
    this.isVisible.set(scrollY < this.lastPosition && scrollY > innerHeight && !isAtEnd);
    this.lastPosition = scrollY;
  }
}
