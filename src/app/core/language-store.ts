import { DOCUMENT, effect, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { catchError, Observable, of } from 'rxjs';

import { readPreference, savePreference } from './storage';

export const LANGUAGES = ['en', 'es'] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'en';

const STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class LanguageStore {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);

  readonly current = this.translate.currentLang;

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.current() ?? DEFAULT_LANGUAGE;
    });
  }

  init(): Observable<unknown> {
    const candidates = [readPreference(STORAGE_KEY), this.translate.getBrowserLang()];
    const language = candidates.find(isLanguage) ?? DEFAULT_LANGUAGE;
    // The app must start even if the translations fail to load.
    return this.translate.use(language).pipe(catchError(() => of(null)));
  }

  select(language: Language): void {
    savePreference(STORAGE_KEY, language);
    this.translate.use(language);
  }
}

function isLanguage(value: string | null | undefined): value is Language {
  return LANGUAGES.some((language) => language === value);
}
