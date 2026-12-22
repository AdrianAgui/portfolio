import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { SectionLink } from '../../shared/section-link/section-link';
import { LangPicker } from '../lang-picker/lang-picker';
import { MobileMenu } from '../mobile-menu/mobile-menu';
import { NavBar } from '../nav-bar/nav-bar';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-header',
  imports: [LangPicker, MobileMenu, NavBar, SectionLink, ThemeToggle, TranslatePipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: { '(window:scroll)': 'onScroll()' }
})
export class Header {
  private readonly window = inject(DOCUMENT).defaultView;

  protected readonly isScrolled = signal(false);

  protected onScroll(): void {
    this.isScrolled.set((this.window?.scrollY ?? 0) > 0);
  }
}
