import { afterNextRender, Component, DOCUMENT, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { BackToTop } from './layout/back-to-top/back-to-top';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { SocialLinks } from './layout/social-links/social-links';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Experience } from './sections/experience/experience';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';
import { Studies } from './sections/studies/studies';
import { SectionLink } from './shared/section-link/section-link';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, About, Experience, Studies, Projects, Skills, Contact, Footer, SocialLinks, BackToTop, SectionLink, TranslatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly document = inject(DOCUMENT);

  constructor() {
    // The browser looks for the section of the URL before Angular paints it, so it has to be done again here.
    afterNextRender(() => this.goToSectionInUrl());
  }

  private goToSectionInUrl(): void {
    const window = this.document.defaultView;
    const section = this.document.getElementById(this.document.location.hash.slice(1));
    if (!window || !section) {
      return;
    }

    section.scrollIntoView({ behavior: 'instant' });
    section.focus({ preventScroll: true });

    // The web fonts change the height of the page: corrects the position, unless the visitor has already moved.
    const position = window.scrollY;
    this.document.fonts.ready.then(() => {
      if (window.scrollY === position) {
        section.scrollIntoView({ behavior: 'instant' });
      }
    });
  }
}
