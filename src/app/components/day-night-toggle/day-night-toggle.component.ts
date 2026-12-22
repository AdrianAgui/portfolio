import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Themes } from 'src/app/theme/symbols';
import { ThemeService } from 'src/app/theme/theme.service';

@Component({
  selector: 'app-day-night-toggle',
  templateUrl: './day-night-toggle.component.html',
  styleUrls: ['./day-night-toggle.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class DayNightToggleComponent {
  constructor(private readonly themeService: ThemeService) {}

  get isLight(): boolean {
    return this.themeService.getActiveTheme().name === Themes.LIGHT;
  }

  toggle() {
    this.themeService.selectTheme(this.isLight ? Themes.DARK : Themes.LIGHT);
  }
}
