export interface Job {
  /** Key under `experience` in the translation files. */
  id: string;
  company: string;
  /** Keys under `highlights` of the job in the translation files. */
  highlights: readonly string[];
  techs: readonly string[];
  current?: boolean;
}

export interface Degree {
  /** Key under `studies` in the translation files. */
  id: string;
  school: string;
}

export const JOBS: readonly Job[] = [
  {
    id: 'cabify',
    company: 'Cabify',
    highlights: ['charging', 'migration', 'observability', 'agents'],
    techs: ['React', 'Angular', 'TypeScript', 'Go', 'Grafana', 'Claude Code'],
    current: true
  },
  { id: 'vecttor', company: 'Vecttor', highlights: ['app', 'lockers', 'backend'], techs: ['Angular', 'TypeScript', '.NET'] },
  {
    id: 'aktios',
    company: 'Aktios Digital Services',
    highlights: ['products', 'clients', 'quality'],
    techs: ['Angular', 'Ionic', 'TypeScript', 'Java', 'Jenkins']
  },
  { id: 'sener', company: 'Sener', highlights: [], techs: [] }
];

export const DEGREES: readonly Degree[] = [
  { id: 'computerEngineering', school: 'Universitat Autònoma de Barcelona' },
  { id: 'asix', school: 'IES Sabadell' }
];
