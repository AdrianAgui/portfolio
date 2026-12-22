import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { LangPicker } from '../lang-picker/lang-picker';
import { MobileMenu } from '../mobile-menu/mobile-menu';
import { NavBar } from '../nav-bar/nav-bar';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-header',
  imports: [LangPicker, MobileMenu, NavBar, ThemeToggle, TranslatePipe],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {}
