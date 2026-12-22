export interface NavItem {
  /** Key under `navbar` in the translation files. */
  id: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', href: '#' },
  { id: 'about', href: '#about' },
  { id: 'projects', href: '#projects' },
  { id: 'skills', href: '#skills' },
  { id: 'contact', href: '#contact' }
];
