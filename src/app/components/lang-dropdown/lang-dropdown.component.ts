import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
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
export class LangDropdownComponent implements OnInit {
  faAngleDown = faAngleDown;
  currentLang!: string;

  constructor(private readonly translator: TranslateService, private readonly language: LanguageService) {}

  ngOnInit(): void {
    this.currentLang = this.translator.currentLang;
    this.translator.onLangChange.subscribe((langEvent) => (this.currentLang = langEvent.lang));
  }

  lang(lang: string) {
    this.language.select(lang);
  }
}
