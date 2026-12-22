import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { BackToTop } from '../back-to-top/back-to-top';

@Component({
  selector: 'app-footer',
  imports: [BackToTop, TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {}
