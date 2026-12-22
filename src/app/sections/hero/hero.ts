import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { faEnvelope, faEnvelopeOpen } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { yearsSince } from '../../core/years-since';
import { CAREER_START_DATE } from '../../data/profile';
import { Icon } from '../../shared/icon/icon';
import { SectionLink } from '../../shared/section-link/section-link';

@Component({
  selector: 'app-hero',
  imports: [Icon, NgOptimizedImage, SectionLink, TranslatePipe],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {
  protected readonly experience = yearsSince(CAREER_START_DATE);
  /** Keys under `home.tagline` in the translation files, one line each. */
  protected readonly tagline = ['place', 'experience', 'path'];
  /** What makes the light cross the photo: the image arriving, or a mouse or finger reaching it. */
  protected readonly shine = signal<'load' | 'pointer' | null>(null);
  protected readonly faEnvelope = faEnvelope;
  protected readonly faEnvelopeOpen = faEnvelopeOpen;
}
