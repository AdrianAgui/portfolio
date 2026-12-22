import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-back-to-top',
  imports: [Icon, TranslatePipe],
  templateUrl: './back-to-top.html',
  styleUrl: './back-to-top.scss',
  host: { '(window:scroll)': 'onScroll()' }
})
export class BackToTop {
  private readonly window = inject(DOCUMENT).defaultView;

  protected readonly faArrowUp = faArrowUp;
  protected readonly isVisible = signal(false);

  protected onScroll(): void {
    this.isVisible.set(!!this.window?.scrollY);
  }
}
