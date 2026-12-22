import { Component } from '@angular/core';

import { BackToTop } from './layout/back-to-top/back-to-top';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { SocialLinks } from './layout/social-links/social-links';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, About, Projects, Skills, Contact, Footer, SocialLinks, BackToTop],
  templateUrl: './app.html',
  // The sticky header needs a block parent as tall as the whole page.
  styles: ':host { display: block; }'
})
export class App {}
