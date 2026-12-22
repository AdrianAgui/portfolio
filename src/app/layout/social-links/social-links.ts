import { Component } from '@angular/core';

import { SOCIAL_LINKS } from '../../data/profile';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-social-links',
  imports: [Icon],
  templateUrl: './social-links.html',
  styleUrl: './social-links.scss'
})
export class SocialLinks {
  protected readonly links = SOCIAL_LINKS;
}
