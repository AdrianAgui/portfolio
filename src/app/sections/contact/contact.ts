import { Component } from '@angular/core';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { EMAIL, SOCIAL_LINKS } from '../../data/profile';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-contact',
  imports: [Icon, TranslatePipe],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  protected readonly formUrl = `https://formsubmit.co/${EMAIL}`;
  protected readonly links = SOCIAL_LINKS;
  protected readonly faPaperPlane = faPaperPlane;
}
