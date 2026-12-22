import { computed, DOCUMENT, effect, inject, Injectable, signal } from '@angular/core';

import { readPreference, savePreference } from './storage';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

/** Sets `data-theme` on <html>. The colors of each theme live in styles.scss. */
@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private readonly document = inject(DOCUMENT);
  private readonly theme = signal<Theme>(savedTheme() ?? themeByHour());

  readonly isLight = computed(() => this.theme() === 'light');

  constructor() {
    effect(() => {
      this.document.documentElement.dataset['theme'] = this.theme();
    });
  }

  toggle(): void {
    this.theme.set(this.isLight() ? 'dark' : 'light');
    savePreference(STORAGE_KEY, this.theme());
  }
}

function savedTheme(): Theme | null {
  const saved = readPreference(STORAGE_KEY);
  return saved === 'light' || saved === 'dark' ? saved : null;
}

function themeByHour(): Theme {
  const hour = new Date().getHours();
  return hour > 6 && hour < 20 ? 'light' : 'dark';
}
