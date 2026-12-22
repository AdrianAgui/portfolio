import { faGithub, faLinkedin, IconDefinition } from '@fortawesome/free-brands-svg-icons';

export const EMAIL = 'adrianagui9@gmail.com';
export const BIRTH_DATE = new Date(1992, 5, 22);
export const CAREER_START_DATE = new Date(2016, 7, 1);

export interface SocialLink {
  name: string;
  url: string;
  icon: IconDefinition;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: 'Github', url: 'https://github.com/AdrianAgui', icon: faGithub },
  { name: 'Linkedin', url: 'https://www.linkedin.com/in/adrian-aguirre-sanchez/', icon: faLinkedin }
];
