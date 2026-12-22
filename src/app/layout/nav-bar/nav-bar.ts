import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { NAV_ITEMS } from '../nav-items';

@Component({
  selector: 'app-nav-bar',
  imports: [TranslatePipe],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss'
})
export class NavBar {
  protected readonly items = NAV_ITEMS;
}
