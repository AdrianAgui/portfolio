import { faGithub, faLinkedin, IconDefinition } from '@fortawesome/free-brands-svg-icons';

export const EMAIL = 'adrian.agui9@gmail.com';
/** Public by design: Web3Forms uses it to know which inbox gets the messages. */
export const CONTACT_FORM_KEY = '22281353-427f-4c62-a4c5-f490eb975869';
export const GITHUB_URL = 'https://github.com/AdrianAgui';
export const CAREER_START_DATE = new Date(2016, 7, 1);

export interface SocialLink {
  name: string;
  url: string;
  icon: IconDefinition;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: 'GitHub', url: GITHUB_URL, icon: faGithub },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/adrian-aguirre-sanchez/', icon: faLinkedin }
];
