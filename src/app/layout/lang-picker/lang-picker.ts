import { Component, inject } from '@angular/core';
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { LANGUAGES, LanguageStore } from '../../core/language-store';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-lang-picker',
  imports: [Icon, TranslatePipe],
  templateUrl: './lang-picker.html',
  styleUrl: './lang-picker.scss'
})
export class LangPicker {
  protected readonly language = inject(LanguageStore);
  protected readonly languages = LANGUAGES;
  protected readonly faAngleDown = faAngleDown;
}
