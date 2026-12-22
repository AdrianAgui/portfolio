import { afterNextRender, Component, ElementRef, signal, viewChildren } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { JOBS } from '../../data/experience';
import { Chip } from '../../shared/chip/chip';
import { SectionHeading } from '../../shared/section-heading/section-heading';
import { SectionLink } from '../../shared/section-link/section-link';

/** Distance from the top of the screen. The index leaves a job well above it, and the next one never gets there with it. */
const READING_LINE = 240;

@Component({
  selector: 'app-experience',
  imports: [Chip, SectionHeading, SectionLink, TranslatePipe],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  host: { '(window:scroll)': 'updateInView()', '(window:resize)': 'updateInView()' }
})
export class Experience {
  private readonly stops = viewChildren<ElementRef<HTMLElement>>('stop');

  protected readonly jobs = JOBS;
  /** Id of the job being read, to mark it in the index. */
  protected readonly inView = signal(JOBS[0].id);

  constructor() {
    afterNextRender(() => this.updateInView());
  }

  /** The last job whose card has passed the line, or the first one before that. */
  protected updateInView(): void {
    const passed = this.stops().filter(({ nativeElement }) => nativeElement.getBoundingClientRect().top <= READING_LINE);
    this.inView.set(passed.at(-1)?.nativeElement.id ?? JOBS[0].id);
  }
}
