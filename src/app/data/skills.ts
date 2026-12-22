export interface Skill {
  /** Key under `skills.tooltip` in the translation files. */
  id: string;
  image: string;
}

export const MAIN_SKILLS: readonly Skill[] = [
  { id: 'javascript', image: 'icons/js.png' },
  { id: 'angular', image: 'icons/angular.png' },
  { id: 'typescript', image: 'icons/typescript.png' },
  { id: 'go', image: 'icons/go.svg' },
  { id: 'html', image: 'icons/html.png' },
  { id: 'css', image: 'icons/css.png' },
  { id: 'sass', image: 'icons/sass.png' },
  { id: 'tailwind', image: 'icons/tailwind.png' },
  { id: 'git', image: 'icons/git.png' },
  { id: 'atlassian', image: 'icons/atlassian.png' },
  { id: 'scrum', image: 'icons/scrum.png' }
];

export const OTHER_SKILLS: readonly Skill[] = [
  { id: 'react', image: 'icons/react.png' },
  { id: 'reactnative', image: 'icons/react-native.png' },
  { id: 'nextjs', image: 'icons/nextjs.png' },
  { id: 'eth', image: 'icons/ethereum.png' },
  { id: 'blockchain', image: 'icons/blockchain.png' },
  { id: 'node', image: 'icons/node.png' },
  { id: 'vite', image: 'icons/vite.png' }
];
