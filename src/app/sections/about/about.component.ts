import { Component, ChangeDetectionStrategy } from '@angular/core';

const BIRTH_DATE = { year: 1992, month: 6, day: 22 };
const CAREER_START_DATE = { year: 2016, month: 8, day: 1 };

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class AboutComponent {
  age = this.yearsSince(BIRTH_DATE);
  experience = this.yearsSince(CAREER_START_DATE);

  private yearsSince({ year, month, day }: { year: number; month: number; day: number }): number {
    const today = new Date();
    const currentMonth = today.getMonth() + 1;
    const anniversaryPassed = currentMonth > month || (currentMonth === month && today.getDate() >= day);
    return today.getFullYear() - year - (anniversaryPassed ? 0 : 1);
  }
}
