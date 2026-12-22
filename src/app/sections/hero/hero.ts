import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { EMAIL } from '../../data/profile';
import { Icon } from '../../shared/icon/icon';
import { Wave } from '../../shared/wave/wave';

@Component({
  selector: 'app-hero',
  imports: [Icon, NgOptimizedImage, TranslatePipe, Wave],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {
  protected readonly email = EMAIL;
  protected readonly faEnvelope = faEnvelope;
}
