export interface Tech {
  name: string;
  image: string;
}

export interface Project {
  /** Key under `projects` in the translation files. */
  id: string;
  image: { src: string; width: number; height: number };
  techs: readonly Tech[];
  /** Live demo, only while it is deployed. */
  demo?: string;
  frontend: string;
  backend?: string;
}

const ANGULAR: Tech = { name: 'Angular', image: 'icons/angular.png' };
const BLOCKCHAIN: Tech = { name: 'Blockchain', image: 'icons/blockchain.png' };
const HTML: Tech = { name: 'HTML5', image: 'icons/html.png' };
const MATERIAL_UI: Tech = { name: 'Material UI', image: 'icons/mui.png' };
const NEXTJS: Tech = { name: 'NextJS', image: 'icons/nextjs.png' };
const NODEJS: Tech = { name: 'NodeJS', image: 'icons/node.png' };
const REACT: Tech = { name: 'React', image: 'icons/react.png' };
const SASS: Tech = { name: 'Sass', image: 'icons/sass.png' };
const TAILWIND: Tech = { name: 'TailwindCSS', image: 'icons/tailwind.png' };
const TYPESCRIPT: Tech = { name: 'Typescript', image: 'icons/typescript.png' };
const VITE: Tech = { name: 'Vite', image: 'icons/vite.png' };

export const PROJECTS: readonly Project[] = [
  {
    id: 'gamerburst',
    image: { src: 'img/gamerburst.png', width: 1901, height: 778 },
    techs: [REACT, TYPESCRIPT, VITE, MATERIAL_UI, TAILWIND],
    frontend: 'https://github.com/AdrianAgui/gamer-burst'
  },
  {
    id: 'pokegen',
    image: { src: 'img/pokegen.png', width: 1885, height: 930 },
    techs: [REACT, NEXTJS, TAILWIND],
    demo: 'https://pokegen.vercel.app',
    frontend: 'https://github.com/AdrianAgui/pokedex-gen'
  },
  {
    id: 'wallapop',
    image: { src: 'img/wallapop.png', width: 947, height: 439 },
    techs: [ANGULAR, TYPESCRIPT, SASS, HTML],
    frontend: 'https://github.com/AdrianAgui/wallapop-frontend-test'
  },
  {
    id: 'dummycoin',
    image: { src: 'img/dummycoin.png', width: 958, height: 469 },
    techs: [ANGULAR, TYPESCRIPT, BLOCKCHAIN, NODEJS],
    frontend: 'https://github.com/AdrianAgui/dummycoin-frontend',
    backend: 'https://github.com/AdrianAgui/dummycoin-backend'
  }
];
