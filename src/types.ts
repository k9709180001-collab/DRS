export type GeometryType = 'craneBarge' | 'hull' | 'jackup' | 'buoy' | 'tug' | 'dockGate';

export type HullViewPreset = 'free' | 'profile' | 'plan' | 'body';

export type ColorTheme = 'ocean' | 'signal' | 'thermal' | 'emerald' | 'gold';

export interface SceneConfig {
  geometry: GeometryType;
  theme: ColorTheme;
  wireframe: boolean;
  particleDensity: number;
  rotationSpeed: number;
  mouseParallax: boolean;
  bloomEffect: boolean;
  hullView: HullViewPreset;
  modelMode: string;
}

export interface ServiceGroup {
  title?: string;
  items: string[];
  twoColumn?: boolean;
}

export interface ServiceShot {
  src: string;
  alt: string;
  caption: string;
}

export interface ServiceTab {
  id: 'design' | 'newbuild' | 'naval' | 'marine';
  label: string;
  shortLabel: string;
  summary: string;
  groups: ServiceGroup[];
  shots: ServiceShot[];
}

export interface ProjectItem {
  id: string;
  title: string;
  group: 'done' | 'other';
  label: string;
  image: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface HistoryMilestone {
  period: string;
  text: string;
}

export interface ClientLogo {
  name: string;
  src: string;
}

export interface FaqItem {
  id: string;
  category: 'Marine Services' | 'Design & FEA' | 'Registration & Surveys' | 'Company & Contact';
  question: string;
  answer: string;
}

export interface ReportMetric {
  label: string;
  value: string;
  detail: string;
}
