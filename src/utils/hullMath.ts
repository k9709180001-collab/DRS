import { HullViewPreset } from '../types';

/** Parametric vessel hull particulars (metres) from DRS Marine lines plan */
export const HULL_PARAMS = {
  length: 100,
  beam: 17,
  depth: 9,
  draft: 4.6,
  scale: 0.105
} as const;

export function fw(u: number): number {
  if (u > 0.2) {
    const k = (u - 0.2) / 0.8;
    return Math.max(0, 1 - Math.pow(k, 2.3));
  }
  if (u < -0.55) {
    const j = (-u - 0.55) / 0.45;
    return 1 - 0.38 * j * j;
  }
  return 1;
}

export function pex(u: number): number {
  if (u > 0.2) return 0.2 + (0.75 * (u - 0.2)) / 0.8;
  if (u < -0.4) return 0.2 + (0.5 * (-u - 0.4)) / 0.6;
  return 0.2;
}

export function zb(u: number): number {
  const { depth } = HULL_PARAMS;
  if (u < -0.6) {
    const k = (-u - 0.6) / 0.4;
    return depth * 0.5 * k * k;
  }
  if (u > 0.88) {
    const j = (u - 0.88) / 0.12;
    return depth * 0.12 * j * j;
  }
  return 0;
}

export function zd(u: number): number {
  const { depth } = HULL_PARAMS;
  return depth + (u > 0 ? 1.6 * u * u : 0.5 * u * u);
}

/**
 * Computes a 3D point on the ship hull in Three.js Y-up coordinates
 * (X = fore/aft, Y = vertical above waterline, Z = port/starboard).
 */
export function hullPoint(u: number, t: number, side: 1 | -1): [number, number, number] {
  const { length, beam, draft, scale } = HULL_PARAMS;
  const z0 = zb(u);
  const z1 = zd(u);
  const z = z0 + t * (z1 - z0);
  const y = side * (beam / 2) * fw(u) * Math.pow(Math.max(0, t), pex(u));
  const rake = u > 0.5 ? 7 * Math.pow((u - 0.5) / 0.5, 2) * (t - 0.35) : 0;
  return [(u * length) / 2 * scale + rake * scale, (z - draft) * scale, y * scale];
}

export function halfWidthAtWaterline(xMeters: number): number {
  const { length, beam, draft } = HULL_PARAMS;
  const u = xMeters / (length / 2);
  if (u <= -1 || u >= 1) return 0;
  const z0 = zb(u);
  const t = (draft - z0) / (zd(u) - z0);
  if (t <= 0) return 0;
  return (beam / 2) * fw(u) * Math.pow(Math.min(t, 1), pex(u));
}

export interface HullSegmentBuffers {
  hullPositions: Float32Array;
  loadLinePositions: Float32Array;
  superstructurePositions: Float32Array;
}

function pushPolylineSegments(target: number[], pts: Array<[number, number, number]>) {
  for (let i = 0; i < pts.length - 1; i++) {
    target.push(
      pts[i][0],
      pts[i][1],
      pts[i][2],
      pts[i + 1][0],
      pts[i + 1][1],
      pts[i + 1][2]
    );
  }
}

function pushBoxSegments(
  target: number[],
  x0: number,
  x1: number,
  halfWidth: number,
  z0: number,
  z1: number
) {
  const s = HULL_PARAMS.scale;
  const ax0 = x0 * s;
  const ax1 = x1 * s;
  const hw = halfWidth * s;
  const y0 = z0 * s;
  const y1 = z1 * s;

  pushPolylineSegments(target, [
    [ax0, y0, -hw],
    [ax1, y0, -hw],
    [ax1, y0, hw],
    [ax0, y0, hw],
    [ax0, y0, -hw]
  ]);
  pushPolylineSegments(target, [
    [ax0, y1, -hw],
    [ax1, y1, -hw],
    [ax1, y1, hw],
    [ax0, y1, hw],
    [ax0, y1, -hw]
  ]);
  const corners: Array<[number, number]> = [
    [ax0, -hw],
    [ax1, -hw],
    [ax1, hw],
    [ax0, hw]
  ];
  for (const [cx, cz] of corners) {
    target.push(cx, y0, cz, cx, y1, cz);
  }
}

/** Builds typed segment buffers for stations, waterlines, deck beams, load line, and superstructure */
export function buildShipHullSegments(): HullSegmentBuffers {
  const hull: number[] = [];
  const loadLine: number[] = [];
  const superStruct: number[] = [];
  const { depth, draft, scale } = HULL_PARAMS;

  // Stations & deck beams
  for (let i = 0; i <= 24; i++) {
    const u = -1 + i / 12;
    for (const side of [-1, 1] as const) {
      const pts: Array<[number, number, number]> = [];
      for (let j = 0; j <= 14; j++) {
        const t = j / 14;
        const curvedT = t * t * (3 - 2 * t) * 0.4 + t * 0.6;
        pts.push(hullPoint(u, curvedT, side));
      }
      pushPolylineSegments(hull, pts);
    }
    if (i % 2 === 0) {
      pushPolylineSegments(hull, [hullPoint(u, 1, -1), hullPoint(u, 1, 1)]);
    }
  }

  // Waterlines and deck edge
  for (const tt of [0.12, 0.28, 0.66, 0.84, 1]) {
    for (const side of [-1, 1] as const) {
      const pts: Array<[number, number, number]> = [];
      for (let i = 0; i <= 72; i++) {
        pts.push(hullPoint(-1 + i / 36, tt, side));
      }
      pushPolylineSegments(hull, pts);
    }
  }

  // Design load line (draft)
  for (const side of [-1, 1] as const) {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i <= 90; i++) {
      const u = -1 + i / 45;
      const z0 = zb(u);
      const tt = (draft - z0) / (zd(u) - z0);
      if (tt > 0 && tt <= 1) {
        pts.push(hullPoint(u, tt, side));
      }
    }
    pushPolylineSegments(loadLine, pts);
  }

  // Keel & stem
  const keelPts: Array<[number, number, number]> = [];
  for (let i = 0; i <= 72; i++) {
    keelPts.push(hullPoint(-1 + i / 36, 0, 1));
  }
  pushPolylineSegments(hull, keelPts);

  const stemPts: Array<[number, number, number]> = [];
  for (let j = 0; j <= 10; j++) {
    stemPts.push(hullPoint(1, j / 10, 1));
  }
  pushPolylineSegments(hull, stemPts);

  // Deckhouse, bridge, funnel, mast, hatch coamings, foremast
  const dk = depth - draft + 0.3;
  pushBoxSegments(superStruct, -44, -27, 6.2, dk, dk + 3);
  pushBoxSegments(superStruct, -43, -29, 5.6, dk + 3, dk + 6);
  pushBoxSegments(superStruct, -41, -31, 7.4, dk + 6, dk + 8.6);
  pushBoxSegments(superStruct, -46.5, -44.2, 1.4, dk, dk + 9.5);

  pushPolylineSegments(superStruct, [
    [-36 * scale, (dk + 8.6) * scale, 0],
    [-36 * scale, (dk + 15) * scale, 0]
  ]);
  pushPolylineSegments(superStruct, [
    [-36 * scale, (dk + 13) * scale, -2.6 * scale],
    [-36 * scale, (dk + 13) * scale, 2.6 * scale]
  ]);

  pushBoxSegments(superStruct, -21, -7, 5.2, dk - 0.2, dk + 1.1);
  pushBoxSegments(superStruct, -3, 11, 5.2, dk - 0.1, dk + 1.2);
  pushBoxSegments(superStruct, 15, 27, 4.4, dk + 0.2, dk + 1.5);

  pushPolylineSegments(superStruct, [
    [41 * scale, (dk + 1.4) * scale, 0],
    [41 * scale, (dk + 7.4) * scale, 0]
  ]);

  return {
    hullPositions: new Float32Array(hull),
    loadLinePositions: new Float32Array(loadLine),
    superstructurePositions: new Float32Array(superStruct)
  };
}

export interface HullCameraPose {
  rotX: number;
  rotY: number;
  distance: number;
  offsetX: number;
  offsetY: number;
}

/** Smooth camera/hull orientation target for each naval drawing view preset */
export function getHullPresetPose(preset: HullViewPreset, scrollProgress: number): HullCameraPose {
  switch (preset) {
    case 'profile':
      return { rotX: 0.03, rotY: 0, distance: 12.6, offsetX: 1.4, offsetY: 0.15 };
    case 'plan':
      return { rotX: Math.PI / 2 - 0.06, rotY: 0, distance: 13.0, offsetX: 1.4, offsetY: 0 };
    case 'body':
      return { rotX: 0.06, rotY: Math.PI / 2, distance: 9.8, offsetX: 1.1, offsetY: 0.15 };
    case 'free':
    default: {
      const s = Math.min(1, Math.max(0, scrollProgress));
      return {
        rotX: 0.22 + s * 0.4,
        rotY: -0.56 + s * Math.PI * 1.15,
        distance: 14.8 - s * 2.4,
        offsetX: 0.85 - Math.sin(s * Math.PI) * 0.85,
        offsetY: 1.05 - s * 1.1
      };
    }
  }
}
