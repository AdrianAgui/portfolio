import { ApplicationRef, computed, DOCUMENT, inject, Injectable, signal } from '@angular/core';

import { savePreference } from './storage';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

/**
 * The theme is `data-theme` on <html>, and its colors live in styles.scss.
 * A script in index.html sets the first value before the page is painted, to avoid a flash.
 */
@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private readonly app = inject(ApplicationRef);
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;
  private readonly theme = signal<Theme>(this.root.dataset['theme'] === 'dark' ? 'dark' : 'light');

  readonly isLight = computed(() => this.theme() === 'light');

  /** Changes the theme with a circle that grows from the given element. */
  toggle(origin: Element): void {
    const theme = this.isLight() ? 'dark' : 'light';
    savePreference(STORAGE_KEY, theme);

    const window = this.document.defaultView;
    if (!window || !this.document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.apply(theme);
      return;
    }

    const { left, top, width, height } = origin.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    this.root.style.setProperty('--theme-x', `${x}px`);
    this.root.style.setProperty('--theme-y', `${y}px`);
    this.root.style.setProperty('--theme-radius', `${radius}px`);
    this.document.startViewTransition(() => this.apply(theme));
  }

  private apply(theme: Theme): void {
    this.theme.set(theme);
    this.root.dataset['theme'] = theme;
    // The browser captures the page right after this, so the view must be up to date.
    this.app.tick();
  }
}
