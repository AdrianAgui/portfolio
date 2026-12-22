import { Injectable, Inject, EventEmitter } from '@angular/core';
import { readPreference, savePreference } from '../services/storage';
import { THEMES, ACTIVE_THEME, Theme, Themes } from './symbols';

const STORAGE_KEY = 'theme';

@Injectable()
export class ThemeService {
  themeChange = new EventEmitter<Theme>();

  constructor(
    @Inject(THEMES) public themes: Theme[],
    @Inject(ACTIVE_THEME) public theme: string
  ) {
    const saved = readPreference(STORAGE_KEY);
    this.setTheme(this.themes.some((t) => t.name === saved) ? saved! : this.getThemeByHour());
  }

  getActiveTheme() {
    const theme = this.themes.find((t) => t.name === this.theme);
    if (!theme) {
      throw new Error(`Theme not found: '${this.theme}'`);
    }
    return theme;
  }

  selectTheme(name: string) {
    savePreference(STORAGE_KEY, name);
    this.setTheme(name);
  }

  private setTheme(name: string) {
    this.theme = name;
    this.themeChange.emit(this.getActiveTheme());
  }

  private getThemeByHour(): string {
    const hour = new Date().getHours();
    return hour > 6 && hour < 20 ? Themes.LIGHT : Themes.DARK;
  }
}
