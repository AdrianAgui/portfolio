import { Component, DOCUMENT, effect, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { LangPicker } from '../lang-picker/lang-picker';
import { NAV_ITEMS } from '../nav-items';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-mobile-menu',
  imports: [LangPicker, ThemeToggle, TranslatePipe],
  templateUrl: './mobile-menu.html',
  styleUrl: './mobile-menu.scss',
  host: { '(document:keydown.escape)': 'close()' }
})
export class MobileMenu {
  private readonly document = inject(DOCUMENT);

  protected readonly items = NAV_ITEMS;
  protected readonly isOpen = signal(false);

  constructor() {
    // Keeps the page behind the menu from scrolling.
    effect(() => {
      this.document.body.style.overflow = this.isOpen() ? 'hidden' : '';
    });
  }

  protected toggle(): void {
    this.isOpen.update((isOpen) => !isOpen);
  }

  protected close(): void {
    this.isOpen.set(false);
  }
}
