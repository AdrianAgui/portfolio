import { ApplicationRef, DOCUMENT, effect, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { catchError, Observable, of } from 'rxjs';

import { keepReadingPosition } from './reading-position';
import { readPreference, savePreference } from './storage';

export const LANGUAGES = ['en', 'es'] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'en';

/** Each language in its own words, so everyone can find theirs. */
export const LANGUAGE_NAMES: Record<Language, string> = { en: 'English', es: 'Español' };

const STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class LanguageStore {
  private readonly app = inject(ApplicationRef);
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);

  readonly current = this.translate.currentLang;

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.current() ?? DEFAULT_LANGUAGE;
      this.document.title = `${this.translate.instant('home.name')} | Forward Deployed Engineer`;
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
    // The texts of the other language are longer or shorter: painted right away, to correct the scroll in the same step.
    this.translate.use(language).subscribe(() => keepReadingPosition(this.document, () => this.app.tick()));
  }
}

function isLanguage(value: string | null | undefined): value is Language {
  return LANGUAGES.some((language) => language === value);
}
