import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { SectionLink } from '../../shared/section-link/section-link';
import { CurrentSection } from '../current-section';
import { NAV_ITEMS } from '../nav-items';

@Component({
  selector: 'app-nav-bar',
  imports: [SectionLink, TranslatePipe],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss'
})
export class NavBar {
  protected readonly items = NAV_ITEMS;
  protected readonly current = inject(CurrentSection).id;
}
