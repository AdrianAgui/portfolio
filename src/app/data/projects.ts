import {
  siAlgolia,
  siAngular,
  siExpress,
  siFirebase,
  siMui,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siReactivex,
  siSass,
  siTailwindcss,
  siTypescript,
  siVite
} from 'simple-icons';

import { Skill } from './skills';

export interface Project {
  /** Key under `projects` in the translation files. */
  id: string;
  /** A tight crop of the best part of the screen, so its texts can be read at the size it is shown. */
  image: { src: string; width: number; height: number };
  techs: readonly Skill[];
  /** Live demo, only while it is deployed. */
  demo?: string;
  frontend: string;
  backend?: string;
  /** Made for a hiring process. */
  isTest?: boolean;
  /** Takes the whole row, with a bigger screenshot. For a project that deserves more attention than the rest. */
  featured?: boolean;
}

const ANGULAR: Skill = { name: 'Angular', icon: siAngular, color: '#dd0031' };
const EXPRESS: Skill = { name: 'Express', icon: siExpress };
const MATERIAL_UI: Skill = { name: 'Material UI', icon: siMui, color: '#007fff' };
const NODEJS: Skill = { name: 'Node.js', icon: siNodedotjs, color: '#5fa04e' };
const REACT: Skill = { name: 'React', icon: siReact, color: '#61dafb' };
const RXJS: Skill = { name: 'RxJS', icon: siReactivex, color: '#c936a5' };
const SASS: Skill = { name: 'Sass', icon: siSass, color: '#cc6699' };
const TAILWIND: Skill = { name: 'Tailwind CSS', icon: siTailwindcss, color: '#06b6d4' };
const TYPESCRIPT: Skill = { name: 'TypeScript', icon: siTypescript, color: '#3178c6' };
const VITE: Skill = { name: 'Vite', icon: siVite, color: '#9135ff' };

export const PROJECTS: readonly Project[] = [
  // Without a demo: the app is no longer deployed, and pokegen.vercel.app shows a different site now.
  {
    id: 'pokegen',
    image: { src: 'img/pokegen.jpg', width: 1280, height: 800 },
    techs: [
      { name: 'Next.js', icon: siNextdotjs },
      REACT,
      { name: 'Firebase', icon: siFirebase, color: '#ff9100' },
      { name: 'Algolia', icon: siAlgolia, color: '#003dff' },
      TAILWIND
    ],
    frontend: 'https://github.com/AdrianAgui/pokedex-gen'
  },
  {
    id: 'dummycoin',
    image: { src: 'img/dummycoin.png', width: 1280, height: 800 },
    techs: [NODEJS, EXPRESS, ANGULAR, TYPESCRIPT],
    frontend: 'https://github.com/AdrianAgui/dummycoin-frontend',
    backend: 'https://github.com/AdrianAgui/dummycoin-backend'
  },
  {
    id: 'gamerburst',
    image: { src: 'img/gamerburst.jpg', width: 1280, height: 800 },
    techs: [REACT, TYPESCRIPT, VITE, MATERIAL_UI, TAILWIND],
    frontend: 'https://github.com/AdrianAgui/gamer-burst'
  },
  {
    id: 'wallapop',
    image: { src: 'img/wallapop.jpg', width: 1280, height: 800 },
    techs: [ANGULAR, TYPESCRIPT, RXJS, SASS],
    frontend: 'https://github.com/AdrianAgui/wallapop-frontend-test',
    isTest: true
  }
];
