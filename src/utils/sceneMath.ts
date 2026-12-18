import { ColorTheme, GeometryType, SceneConfig } from '../types';

export interface ThemePalette {
  id: ColorTheme;
  label: string;
  colorA: number;
  colorB: number;
  hexA: string;
  hexB: string;
  satellites: readonly [number, number, number, number];
}

export interface GeometryOption {
  type: GeometryType;
  label: string;
  shortSpec: string;
}

export const DEFAULT_SCENE_CONFIG: SceneConfig = {
  geometry: 'craneBarge',
  theme: 'ocean',
  wireframe: false,
  particleDensity: 900,
  rotationSpeed: 1,
  mouseParallax: true,
  bloomEffect: true,
  hullView: 'free',
  modelMode: 'overview'
};

export interface ModelControlOption {
  id: string;
  label: string;
}

export interface ModelControlSpec {
  label: string;
  ariaLabel: string;
  options: readonly ModelControlOption[];
}

export const MODEL_CONTROLS: Record<GeometryType, ModelControlSpec> = {
  craneBarge: {
    label: 'Crane mode:',
    ariaLabel: 'Crane barge engineering controls',
    options: [
      { id: 'overview', label: '3D' },
      { id: 'slew', label: 'Slew 90°' },
      { id: 'hoist', label: 'Hoist Lift' },
      { id: 'plan', label: 'Deck Plan' }
    ]
  },
  hull: {
    label: 'Turn the hull:',
    ariaLabel: 'Ship hull camera view',
    options: [
      { id: 'free', label: '3D' },
      { id: 'profile', label: 'Profile' },
      { id: 'plan', label: 'Plan' },
      { id: 'body', label: 'Body plan' }
    ]
  },
  jackup: {
    label: 'Jack-up mode:',
    ariaLabel: 'Jack-up barge engineering controls',
    options: [
      { id: 'overview', label: '3D' },
      { id: 'elevated', label: 'Elevated' },
      { id: 'floating', label: 'Floating' },
      { id: 'spudcans', label: 'Spudcans' }
    ]
  },
  buoy: {
    label: 'Buoy analysis:',
    ariaLabel: 'Mooring buoy analysis controls',
    options: [
      { id: 'overview', label: '3D' },
      { id: 'topFea', label: 'Top FEA' },
      { id: 'calm', label: 'Calm Sea' },
      { id: 'storm', label: 'Storm Load' }
    ]
  },
  tug: {
    label: 'Tug view:',
    ariaLabel: 'Harbour tug view controls',
    options: [
      { id: 'overview', label: '3D' },
      { id: 'profile', label: 'Profile' },
      { id: 'ahead', label: 'Full Ahead' },
      { id: 'plan', label: 'Top GA' }
    ]
  },
  dockGate: {
    label: 'Gate operation:',
    ariaLabel: 'Dock gate operation controls',
    options: [
      { id: 'overview', label: '3D' },
      { id: 'closed', label: 'Closed' },
      { id: 'open', label: 'Swing Open' },
      { id: 'elevation', label: 'Elevation' }
    ]
  }
};

export const GEOMETRY_OPTIONS: readonly GeometryOption[] = [
  { type: 'craneBarge', label: 'Crane Barge', shortSpec: 'Offshore Heavy-Lift' },
  { type: 'hull', label: 'Ship Hull Lines', shortSpec: 'Naval Blueprint' },
  { type: 'jackup', label: 'Jack-Up Barge', shortSpec: 'Elevated FEA' },
  { type: 'buoy', label: '4 m Mooring Buoy', shortSpec: 'DRS-26-10-09 FEA' },
  { type: 'tug', label: 'Harbour Tug 2', shortSpec: 'General Arrangement' },
  { type: 'dockGate', label: 'Dock Gate', shortSpec: 'Structural Steel' }
];

export const THEME_PALETTES: Record<ColorTheme, ThemePalette> = {
  ocean: {
    id: 'ocean',
    label: 'Marine Sky',
    colorA: 0x38bdf8,
    colorB: 0xea580c,
    hexA: '#38BDF8',
    hexB: '#EA580C',
    satellites: [0x38bdf8, 0xea580c, 0x0d9488, 0x0c4a6e]
  },
  signal: {
    id: 'signal',
    label: 'DRS Royal',
    colorA: 0x1e40af,
    colorB: 0xb91c1c,
    hexA: '#1E40AF',
    hexB: '#B91C1C',
    satellites: [0x1e40af, 0xb91c1c, 0x0ea5e9, 0x082f49]
  },
  thermal: {
    id: 'thermal',
    label: 'Offshore Amber',
    colorA: 0xea580c,
    colorB: 0xf59e0b,
    hexA: '#EA580C',
    hexB: '#F59E0B',
    satellites: [0xea580c, 0xf59e0b, 0x0284c7, 0x0f172a]
  },
  emerald: {
    id: 'emerald',
    label: 'Sea Teal',
    colorA: 0x0d9488,
    colorB: 0x0284c7,
    hexA: '#0D9488',
    hexB: '#0284C7',
    satellites: [0x0d9488, 0x0284c7, 0x38bdf8, 0xea580c]
  },
  gold: {
    id: 'gold',
    label: 'Crane Gold',
    colorA: 0xd97706,
    colorB: 0x0c4a6e,
    hexA: '#D97706',
    hexB: '#0C4A6E',
    satellites: [0xd97706, 0x0c4a6e, 0x38bdf8, 0xb91c1c]
  }
};

export const SCENE_CONSTANTS = {
  cameraFov: 45,
  cameraNear: 0.1,
  cameraFar: 100,
  baseCameraZ: 14,
  scrollZoomFactor: 4.0,
  minCameraZ: 8.5,
  fogColor: 0x0a568a,
  fogDensity: 0.012,
  toneMappingExposure: 1.08,
  mouseLerpFactor: 0.05,
  scrollLerpFactor: 0.06,
  galaxyStarCount: 5000,
  galaxyArms: 4,
  galaxyCoreRadius: 0.9,
  galaxyMaxRadius: 6.2,
  galaxyArmSpread: 0.42,
  defaultParticleCount: 900,
  minRotationSpeed: 0.2,
  maxRotationSpeed: 3.0
} as const;

export function getThemePalette(theme: ColorTheme): ThemePalette {
  return THEME_PALETTES[theme] ?? THEME_PALETTES.ocean;
}

export function getGeometryMeta(geometry: GeometryType): GeometryOption {
  return GEOMETRY_OPTIONS.find((g) => g.type === geometry) ?? GEOMETRY_OPTIONS[0];
}

export function clampRotationSpeed(speed: number): number {
  if (!Number.isFinite(speed)) return DEFAULT_SCENE_CONFIG.rotationSpeed;
  return Math.min(
    SCENE_CONSTANTS.maxRotationSpeed,
    Math.max(SCENE_CONSTANTS.minRotationSpeed, Number(speed.toFixed(1)))
  );
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const maxScroll = scrollHeight - innerHeight;
  if (maxScroll <= 0 || !Number.isFinite(scrollY)) return 0;
  return Math.min(1, Math.max(0, scrollY / maxScroll));
}

export function computeCameraZ(scrollProgress: number): number {
  const clamped = Math.min(1, Math.max(0, scrollProgress));
  return Math.max(
    SCENE_CONSTANTS.minCameraZ,
    SCENE_CONSTANTS.baseCameraZ - clamped * SCENE_CONSTANTS.scrollZoomFactor
  );
}

export function dampValue(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

export interface GalaxyStarSample {
  x: number;
  y: number;
  z: number;
  radius: number;
  armIndex: number;
}

export function sampleGalaxyStar(
  index: number,
  rand: () => number,
  options?: {
    numArms?: number;
    coreRadius?: number;
    maxRadius?: number;
    armSpread?: number;
  }
): GalaxyStarSample {
  const numArms = options?.numArms ?? SCENE_CONSTANTS.galaxyArms;
  const coreRadius = options?.coreRadius ?? SCENE_CONSTANTS.galaxyCoreRadius;
  const maxRadius = options?.maxRadius ?? SCENE_CONSTANTS.galaxyMaxRadius;
  const armSpread = options?.armSpread ?? SCENE_CONSTANTS.galaxyArmSpread;

  const rNorm = Math.pow(rand(), 1.6);
  const radius = coreRadius + rNorm * (maxRadius - coreRadius);
  const armIndex = index % numArms;
  const armAngle = (armIndex * 2 * Math.PI) / numArms;
  const spiralOffset = radius * 1.25;

  const signX = rand() < 0.5 ? 1 : -1;
  const signY = rand() < 0.5 ? 1 : -1;
  const signZ = rand() < 0.5 ? 1 : -1;

  const randomX = Math.pow(rand(), 2) * signX * armSpread * (radius * 0.4);
  const randomY = Math.pow(rand(), 2) * signY * (0.25 + (1 - rNorm) * 0.5);
  const randomZ = Math.pow(rand(), 2) * signZ * armSpread * (radius * 0.4);

  const angle = armAngle + spiralOffset;
  return {
    x: Math.cos(angle) * radius + randomX,
    y: randomY,
    z: Math.sin(angle) * radius + randomZ,
    radius,
    armIndex
  };
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function buildProjectQuoteSummary(input: {
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  company?: string;
  interestedIn: string;
  projectDetails: string;
}): string {
  const lines = [`Name: ${input.fullName.trim() || 'Client'}`];
  if (input.email.trim()) lines.push(`Email: ${input.email.trim()}`);
  if (input.phone.trim()) lines.push(`Phone: ${input.phone.trim()}`);
  if (input.address?.trim()) lines.push(`Address: ${input.address.trim()}`);
  if (input.company?.trim()) lines.push(`Company: ${input.company.trim()}`);
  if (input.interestedIn.trim()) lines.push(`Interested in: ${input.interestedIn}`);
  lines.push('', 'Requirements:', input.projectDetails.trim() || 'I need to discuss a marine project.');
  return lines.join('\n');
}
