import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { readPreference, savePreference } from './storage';

const STORAGE_KEY = 'lang';
const DEFAULT_LANG = 'en';
const LANGS = [DEFAULT_LANG, 'es'];

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  constructor(private readonly translate: TranslateService) {}

  init() {
    const candidates = [readPreference(STORAGE_KEY), this.translate.getBrowserLang()];
    this.apply(candidates.find((lang) => !!lang && LANGS.includes(lang)) || DEFAULT_LANG);
  }

  select(lang: string) {
    savePreference(STORAGE_KEY, lang);
    this.apply(lang);
  }

  private apply(lang: string) {
    this.translate.use(lang);
    document.documentElement.lang = lang;
  }
}
