import {
  siAngular,
  siArgo,
  siClaude,
  siCursor,
  siDotnet,
  siFirebase,
  siGitlab,
  siGo,
  siGooglebigquery,
  siGrafana,
  siIonic,
  siJavascript,
  siJenkins,
  siKubernetes,
  siMaterialdesign,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPrometheus,
  siReact,
  siReactivex,
  siReactquery,
  siRedis,
  siSass,
  siSolidity,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  SimpleIcon
} from 'simple-icons';

export interface Skill {
  name: string;
  icon: SimpleIcon;
  /** Brand color. Left out when the logo is black, to use the text color. */
  color?: string;
  /** Part of the logo to show, as a viewBox. Only for logos that are too small in full. */
  crop?: string;
}

export interface FeaturedSkill extends Skill {
  color: string;
  /** Key under `skills.featured` in the translation files. */
  id: string;
  /** Text color that reads well on the brand color. */
  ink: string;
}

export interface SkillGroup {
  /** Key under `skills.groups` in the translation files. */
  id: string;
  skills: readonly Skill[];
}

export const FEATURED_SKILLS: readonly FeaturedSkill[] = [
  { id: 'angular', name: 'Angular', icon: siAngular, color: '#c3002f', ink: '#fff' },
  { id: 'typescript', name: 'TypeScript', icon: siTypescript, color: '#2b6cb3', ink: '#fff' },
  { id: 'react', name: 'React', icon: siReact, color: '#61dafb', ink: '#10212b' },
  { id: 'go', name: 'Go', icon: siGo, color: '#00add8', ink: '#06222b' }
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'frontend',
    skills: [
      { name: 'JavaScript', icon: siJavascript, color: '#d9b800' },
      { name: 'Sass', icon: siSass, color: '#cc6699' },
      { name: 'Tailwind CSS', icon: siTailwindcss, color: '#06b6d4' },
      { name: 'RxJS', icon: siReactivex, color: '#c936a5' },
      { name: 'Angular Material', icon: siMaterialdesign, color: '#7f69c4' },
      { name: 'TanStack Query', icon: siReactquery, color: '#ff4154' },
      { name: 'Vite', icon: siVite, color: '#9135ff' },
      { name: 'Ionic', icon: siIonic, color: '#3880ff' }
    ]
  },
  {
    id: 'backend',
    skills: [
      { name: 'C# / .NET', icon: siDotnet, color: '#7656e0', crop: '0 7 24 10' },
      { name: 'Java', icon: siOpenjdk },
      { name: 'MySQL', icon: siMysql, color: '#4479a1', crop: '13.8 3.6 10.4 10.2' },
      { name: 'Redis', icon: siRedis, color: '#ff4438' },
      { name: 'BigQuery', icon: siGooglebigquery, color: '#669df6' }
    ]
  },
  {
    id: 'infra',
    skills: [
      { name: 'Kubernetes', icon: siKubernetes, color: '#326ce5' },
      { name: 'Argo CD', icon: siArgo, color: '#ef7b4d' },
      { name: 'Grafana', icon: siGrafana, color: '#f46800' },
      { name: 'Prometheus', icon: siPrometheus, color: '#e6522c' },
      { name: 'GitLab CI', icon: siGitlab, color: '#fc6d26' },
      { name: 'Jenkins', icon: siJenkins, color: '#d24939' }
    ]
  },
  {
    id: 'ai',
    skills: [
      { name: 'Claude Code', icon: siClaude, color: '#d97757' },
      { name: 'Cursor', icon: siCursor }
    ]
  },
  {
    id: 'personal',
    skills: [
      { name: 'Next.js', icon: siNextdotjs },
      { name: 'React Native', icon: siReact, color: '#1fb6de' },
      { name: 'Node.js', icon: siNodedotjs, color: '#5fa04e' },
      { name: 'Vercel', icon: siVercel },
      { name: 'Supabase', icon: siSupabase, color: '#2fae76' },
      { name: 'Firebase', icon: siFirebase, color: '#e8590c' },
      { name: 'Solidity', icon: siSolidity }
    ]
  }
];
