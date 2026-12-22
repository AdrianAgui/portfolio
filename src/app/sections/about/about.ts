import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { yearsSince } from '../../core/years-since';
import { BIRTH_DATE, CAREER_START_DATE } from '../../data/profile';
import { Wave } from '../../shared/wave/wave';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, TranslatePipe, Wave],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  protected readonly age = yearsSince(BIRTH_DATE);
  protected readonly experience = yearsSince(CAREER_START_DATE);

  /** Each id is a key under `about` in the translation files. */
  protected readonly cards = [
    { id: 'whoami', image: 'img/whoami.png' },
    { id: 'work', image: 'img/work.png' },
    { id: 'studies', image: 'img/studies.png' }
  ];
}
