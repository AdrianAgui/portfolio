import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ThemeStore } from '../../core/theme-store';

@Component({
  selector: 'app-theme-toggle',
  imports: [TranslatePipe],
  template: `
    <input
      #toggle
      type="checkbox"
      role="switch"
      class="switch"
      [checked]="theme.isLight()"
      [attr.aria-label]="'theme.light' | translate"
      (change)="theme.toggle(toggle)"
    />
  `,
  styleUrl: './theme-toggle.scss'
})
export class ThemeToggle {
  protected readonly theme = inject(ThemeStore);
}
