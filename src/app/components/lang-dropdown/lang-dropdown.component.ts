import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { TranslateService } from '@ngx-translate/core';
import { LanguageService } from 'src/app/services/language.service';

@Component({
  selector: 'app-lang-dropdown',
  templateUrl: './lang-dropdown.component.html',
  styleUrls: ['./lang-dropdown.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class LangDropdownComponent {
  faAngleDown = faAngleDown;

  constructor(
    private readonly translator: TranslateService,
    private readonly language: LanguageService
  ) {}

  get currentLang(): string | null {
    return this.translator.getCurrentLang();
  }

  lang(lang: string) {
    this.language.select(lang);
  }
}
