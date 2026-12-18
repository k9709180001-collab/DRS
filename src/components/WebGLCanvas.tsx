import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SceneConfig } from '../types';
import {
  SCENE_CONSTANTS,
  computeScrollProgress,
  createSeededRandom,
  dampValue,
  getThemePalette
} from '../utils/sceneMath';
import {
  buildShipHullSegments,
  getHullPresetPose,
  halfWidthAtWaterline,
  HULL_PARAMS
} from '../utils/hullMath';
import {
  MarineModelAnimationRefs,
  buildCraneBargeModel,
  buildDockGateModel,
  buildJackupModel,
  buildMooringBuoyModel,
  buildTugBoatModel
} from '../utils/marineModels';

interface WebGLCanvasProps {
  config: SceneConfig;
}

const BG_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const BG_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 m = uMouse;
    float depth = clamp(uScroll, 0.0, 1.0);

    float wave1 = sin(uv.x * 2.5 + uTime * 0.34) * cos(uv.y * 2.0 - uTime * 0.22);
    float wave2 = sin(uv.y * 3.2 + uTime * 0.26) * sin(uv.x * 2.7 + uTime * 0.16);
    float caustic = pow(max(0.0, sin((uv.x * 4.6 + uv.y * 2.8) + uTime * 0.32 + wave1 * 0.5) * 0.5 + 0.5), 4.0);

    vec2 lightOrigin = vec2(0.68 + (m.x - 0.5) * 0.14, 0.72 + (m.y - 0.5) * 0.14);
    float dist = length(uv - lightOrigin);
    float glow = 1.0 - smoothstep(0.0, 0.96, dist);

    // 4 real ocean bathymetry zones (Sunlit surface -> Twilight -> Bathypelagic -> Midnight abyss)
    // Surface / Epipelagic (scroll = 0.0): luminous cerulean / ocean blue
    vec3 surfTop    = vec3(0.102, 0.631, 0.910); // #1AA1E8 bright sunlit ocean blue
    vec3 surfMid    = vec3(0.043, 0.435, 0.690); // #0B6FB0 crisp marine blue
    vec3 surfDeep   = vec3(0.024, 0.255, 0.431); // #06416E deep surface blue

    // Twilight / Mesopelagic (scroll = 0.45): rich sapphire blue
    vec3 twiTop     = vec3(0.039, 0.322, 0.545); // #0A528B twilight blue
    vec3 twiMid     = vec3(0.020, 0.196, 0.365); // #05325D deep sapphire
    vec3 twiDeep    = vec3(0.012, 0.125, 0.251); // #032040 dark marine navy

    // Midnight / Bathypelagic (scroll = 0.80): deep ocean navy
    vec3 midTop     = vec3(0.018, 0.165, 0.314); // #052A50 deep ocean
    vec3 midMid     = vec3(0.008, 0.094, 0.196); // #021832 dark trench blue
    vec3 midDeep    = vec3(0.004, 0.055, 0.129); // #010E21 midnight blue

    // Abyssal Floor (scroll = 1.0): ultra-deep oceanic midnight blue
    vec3 abyTop     = vec3(0.010, 0.098, 0.204); // #031934 abyssal horizon
    vec3 abyMid     = vec3(0.004, 0.051, 0.118); // #010D1E deep abyss
    vec3 abyDeep    = vec3(0.002, 0.027, 0.071); // #000712 ocean floor navy

    float t1 = smoothstep(0.0, 0.42, depth);
    float t2 = smoothstep(0.35, 0.75, depth);
    float t3 = smoothstep(0.70, 1.0, depth);

    vec3 colTop  = mix(mix(mix(surfTop,  twiTop,  t1), midTop,  t2), abyTop,  t3);
    vec3 colMid  = mix(mix(mix(surfMid,  twiMid,  t1), midMid,  t2), abyMid,  t3);
    vec3 colDeep = mix(mix(mix(surfDeep, twiDeep, t1), midDeep, t2), abyDeep, t3);

    // Top of screen slightly lighter than bottom of screen (natural ocean light falloff!)
    float verticalGrad = smoothstep(-0.08, 1.05, uv.y + wave1 * 0.035);
    vec3 finalColor = mix(colDeep, colMid, smoothstep(0.0, 0.68, verticalGrad));
    finalColor = mix(finalColor, colTop, smoothstep(0.38, 1.05, verticalGrad * 0.8 + uv.x * 0.28));

    // Sunlit caustic shimmer near the surface that naturally fades as we dive deeper
    float sunPower = 1.0 - smoothstep(0.0, 0.85, depth);
    finalColor += colTop * caustic * (0.04 + 0.10 * sunPower);

    // Subtle mouse-tracking oceanic sheen
    finalColor = mix(finalColor, mix(colTop * 1.18, uColorA, 0.14), glow * (0.14 + 0.20 * sunPower) + wave2 * 0.015);
    finalColor = mix(finalColor, mix(colTop, uColorB, 0.08), pow(glow, 3.4) * 0.08 * sunPower);

    // Gentle vignette tightening slightly at deeper depths for dramatic submersible feel
    float vig = length((uv - vec2(0.52, 0.54)) * vec2(1.0, 1.08));
    float vigStrength = mix(0.20, 0.42, depth);
    finalColor *= 1.0 - smoothstep(0.42, 1.28, vig) * vigStrength;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

// Reusable scratch objects at module scope (zero per-frame GC allocations)
const _targetColorA = new THREE.Color();
const _targetColorB = new THREE.Color();
const _starWhiteColor = new THREE.Color(0xffffff);
const _fogSurfaceColor = new THREE.Color(0x0a5d96);
const _fogTwilightColor = new THREE.Color(0x042b4e);
const _fogAbyssColor = new THREE.Color(0x010b18);
const _workingFogColor = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererInfo = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererInfo);
  } catch {
    return true;
  }
}

function createStarSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.2)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function disposeObject3D(root: THREE.Object3D | null) {
  if (!root) return;
  root.traverse((obj) => {
    const maybeMesh = obj as THREE.Mesh & THREE.Points & THREE.LineSegments;
    if (maybeMesh.geometry) {
      maybeMesh.geometry.dispose();
    }
    if (maybeMesh.material) {
      const disposeMat = (m: THREE.Material) => {
        const std = m as THREE.MeshStandardMaterial;
        if (std.map) {
          std.map.dispose();
        }
        m.dispose();
      };
      if (Array.isArray(maybeMesh.material)) {
        maybeMesh.material.forEach(disposeMat);
      } else {
        disposeMat(maybeMesh.material);
      }
    }
  });
}

interface SeaGridData {
  lines: THREE.LineSegments;
  baseXZ: Float32Array;
  fadeWeights: Float32Array;
  positions: Float32Array;
}

function createAnimatedSeaGrid(cutoutHull: boolean): SeaGridData {
  const rows = 26;
  const cols = 40;
  const spacingX = 0.65;
  const spacingZ = 0.55;
  const s = HULL_PARAMS.scale;

  const verts: number[] = [];
  const baseXZ: number[] = [];
  const fade: number[] = [];

  for (let r = -rows / 2; r <= rows / 2; r++) {
    const zWorld = r * spacingZ;
    const zMeters = zWorld / s;
    for (let c = -cols / 2; c < cols / 2; c++) {
      const x0 = c * spacingX;
      const x1 = (c + 1) * spacingX;
      if (cutoutHull) {
        const xMidMeters = ((x0 + x1) * 0.5) / s;
        if (Math.abs(zMeters) < halfWidthAtWaterline(xMidMeters) * 0.92) continue;
      }

      const d0 = Math.min(1, Math.hypot(x0 / 13.5, zWorld / 8.5));
      const d1 = Math.min(1, Math.hypot(x1 / 13.5, zWorld / 8.5));
      if (d0 >= 1 && d1 >= 1) continue;

      verts.push(x0, 0, zWorld, x1, 0, zWorld);
      baseXZ.push(x0, zWorld, x1, zWorld);
      fade.push(1 - d0 * d0, 1 - d1 * d1);
    }
  }

  const positions = new Float32Array(verts);
  const colors = new Float32Array(positions.length);
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const lines = new THREE.LineSegments(geom, mat);
  return {
    lines,
    baseXZ: new Float32Array(baseXZ),
    fadeWeights: new Float32Array(fade),
    positions
  };
}

function getVesselPlacement(geometry: SceneConfig['geometry'], isNarrow: boolean) {
  switch (geometry) {
    case 'craneBarge':
      return isNarrow
        ? { offsetX: 0, offsetY: 1.05, dist: 23.0, rotX: 0.30, rotY: -0.68, scale: 0.48 }
        : { offsetX: 4.55, offsetY: -0.22, dist: 16.2, rotX: 0.34, rotY: -0.72, scale: 0.78 };
    case 'jackup':
      return isNarrow
        ? { offsetX: 0, offsetY: 0.85, dist: 23.2, rotX: 0.24, rotY: -0.58, scale: 0.48 }
        : { offsetX: 4.55, offsetY: 0.05, dist: 16.2, rotX: 0.25, rotY: -0.58, scale: 0.76 };
    case 'buoy':
      return isNarrow
        ? { offsetX: 0, offsetY: 1.15, dist: 20.0, rotX: 0.45, rotY: -0.45, scale: 0.58 }
        : { offsetX: 4.45, offsetY: 0.48, dist: 14.8, rotX: 0.52, rotY: -0.45, scale: 0.8 };
    case 'tug':
      return isNarrow
        ? { offsetX: 0, offsetY: 1.05, dist: 20.5, rotX: 0.28, rotY: -0.60, scale: 0.58 }
        : { offsetX: 4.5, offsetY: -0.1, dist: 14.8, rotX: 0.29, rotY: -0.64, scale: 0.82 };
    case 'dockGate':
      return isNarrow
        ? { offsetX: 0, offsetY: 1.05, dist: 22.4, rotX: 0.24, rotY: -0.48, scale: 0.46 }
        : { offsetX: 4.65, offsetY: 0.05, dist: 16.0, rotX: 0.26, rotY: -0.52, scale: 0.72 };
    default:
      return { offsetX: 3.1, offsetY: 0.15, dist: 15.8, rotX: 0.24, rotY: -0.62, scale: 0.92 };
  }
}

interface ModePoseOverride {
  rotX?: number;
  rotY?: number;
  dist?: number;
  offsetY?: number;
  freezeSway?: boolean;
}

function getModePoseOverrides(
  geometry: SceneConfig['geometry'],
  mode: string
): ModePoseOverride {
  switch (geometry) {
    case 'craneBarge':
      if (mode === 'slew') return { rotX: 0.28, rotY: -1.15, dist: 15.0 };
      if (mode === 'hoist') return { rotX: 0.18, rotY: -0.58, dist: 14.5 };
      if (mode === 'plan') return { rotX: 1.46, rotY: 0, dist: 16.5, freezeSway: true };
      return {};
    case 'jackup':
      if (mode === 'elevated') return { rotX: 0.18, rotY: -0.52, dist: 15.8 };
      if (mode === 'floating') return { rotX: 0.34, rotY: -0.68, dist: 15.6 };
      if (mode === 'spudcans') return { rotX: -0.04, rotY: -0.45, dist: 14.2, offsetY: 0.72, freezeSway: true };
      return {};
    case 'buoy':
      if (mode === 'topFea') return { rotX: 1.38, rotY: -0.2, dist: 12.6, freezeSway: true };
      if (mode === 'calm') return { rotX: 0.38, rotY: -0.48, dist: 14.2 };
      if (mode === 'storm') return { rotX: 0.42, rotY: -0.35, dist: 15.4 };
      return {};
    case 'tug':
      if (mode === 'profile') return { rotX: 0.05, rotY: 0, dist: 13.8, freezeSway: true };
      if (mode === 'ahead') return { rotX: 0.24, rotY: -0.92, dist: 14.0 };
      if (mode === 'plan') return { rotX: 1.48, rotY: 0, dist: 15.0, freezeSway: true };
      return {};
    case 'dockGate':
      if (mode === 'closed') return { rotX: 0.22, rotY: -0.35, dist: 15.6 };
      if (mode === 'open') return { rotX: 0.36, rotY: -0.62, dist: 15.4 };
      if (mode === 'elevation') return { rotX: 0.04, rotY: 0, dist: 15.0, freezeSway: true };
      return {};
    default:
      return {};
  }
}

export const WebGLCanvas: React.FC<WebGLCanvasProps> = ({ config }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const configRef = useRef<SceneConfig>(config);
  const rebuildCoreRef = useRef<(() => void) | null>(null);
  const applyThemeRef = useRef<(() => void) | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef({ y: 0, targetY: 0 });
  const poseRef = useRef({ rotX: 0.34, rotY: -0.72, dist: 16.2, offsetX: 4.55, offsetY: -0.22 });

  useEffect(() => {
    const prev = configRef.current;
    configRef.current = config;

    if (
      prev.geometry !== config.geometry ||
      prev.wireframe !== config.wireframe ||
      prev.theme !== config.theme
    ) {
      rebuildCoreRef.current?.();
    }
    if (prev.theme !== config.theme) {
      applyThemeRef.current?.();
    }
  }, [config]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const initialWidth = Math.max(container.clientWidth, 1);
    const initialHeight = Math.max(container.clientHeight, 1);
    const initialPlace = getVesselPlacement(configRef.current.geometry, initialWidth < 900);
    poseRef.current = {
      rotX: initialPlace.rotX,
      rotY: initialPlace.rotY,
      dist: initialPlace.dist,
      offsetX: initialPlace.offsetX,
      offsetY: initialPlace.offsetY
    };

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(SCENE_CONSTANTS.fogColor, SCENE_CONSTANTS.fogDensity);

    const camera = new THREE.PerspectiveCamera(
      SCENE_CONSTANTS.cameraFov,
      initialWidth / initialHeight,
      SCENE_CONSTANTS.cameraNear,
      SCENE_CONSTANTS.cameraFar
    );
    camera.position.set(0, 0, SCENE_CONSTANTS.baseCameraZ);

    // 2. Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = SCENE_CONSTANTS.toneMappingExposure;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.setAttribute('data-testid', 'webgl-canvas');
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // 3. Environment Reflection Map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // 4. Bright Daylight Marine Lighting Rig
    const initialPalette = getThemePalette(configRef.current.theme);
    const hemiLight = new THREE.HemisphereLight(0xf0f9ff, 0x0369a1, 1.55);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.35);
    sunLight.position.set(8, 12, 9);
    scene.add(sunLight);

    const accentLight = new THREE.DirectionalLight(initialPalette.colorA, 1.3);
    accentLight.position.set(-7, 4, 6);
    scene.add(accentLight);

    const rimLight = new THREE.DirectionalLight(initialPalette.colorB, 0.9);
    rimLight.position.set(2, -3, -8);
    scene.add(rimLight);

    // 5. Pass 1: Scroll-Reactive Bathymetric Ocean Depth Shader
    const bgUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(initialWidth, initialHeight) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uColorA: { value: new THREE.Color(initialPalette.colorA) },
      uColorB: { value: new THREE.Color(initialPalette.colorB) }
    };

    const bgGeometry = new THREE.PlaneGeometry(2, 2);
    const bgMaterial = new THREE.ShaderMaterial({
      vertexShader: BG_VERTEX_SHADER,
      fragmentShader: BG_FRAGMENT_SHADER,
      uniforms: bgUniforms,
      depthWrite: false,
      depthTest: false
    });

    const bgPlane = new THREE.Mesh(bgGeometry, bgMaterial);
    const bgCamera = new THREE.Camera();
    const bgScene = new THREE.Scene();
    bgScene.add(bgPlane);

    const starSpriteTexture = createStarSpriteTexture();
    const hullBuffers = buildShipHullSegments();

    // 6. Central Marine Simulation Hierarchy
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    let coreContainer: THREE.Group | null = null;
    let marineRefs: MarineModelAnimationRefs | null = null;
    let hullVesselGroup: THREE.Group | null = null;
    let seaGridData: SeaGridData | null = null;
    let hullHaloRing: THREE.Mesh | null = null;

    const rebuildCore = () => {
      if (coreContainer) {
        mainGroup.remove(coreContainer);
        disposeObject3D(coreContainer);
        coreContainer = null;
      }
      marineRefs = null;
      hullVesselGroup = null;
      seaGridData = null;
      hullHaloRing = null;

      const cfg = configRef.current;
      const palette = getThemePalette(cfg.theme);
      const group = new THREE.Group();

      if (cfg.geometry === 'hull') {
        const vessel = new THREE.Group();

        const hullGeom = new THREE.BufferGeometry();
        hullGeom.setAttribute('position', new THREE.BufferAttribute(hullBuffers.hullPositions, 3));
        const hullMat = new THREE.LineBasicMaterial({
          color: 0xff7a1a,
          transparent: true,
          opacity: cfg.wireframe ? 0.98 : 0.92,
          blending: THREE.NormalBlending,
          depthWrite: false
        });
        vessel.add(new THREE.LineSegments(hullGeom, hullMat));

        const hullGlowMat = new THREE.LineBasicMaterial({
          color: 0xfdba74,
          transparent: true,
          opacity: 0.36,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const hullGlow = new THREE.LineSegments(hullGeom, hullGlowMat);
        hullGlow.scale.set(1.008, 1.012, 1.018);
        vessel.add(hullGlow);

        const wlGeom = new THREE.BufferGeometry();
        wlGeom.setAttribute('position', new THREE.BufferAttribute(hullBuffers.loadLinePositions, 3));
        const wlMat = new THREE.LineBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        vessel.add(new THREE.LineSegments(wlGeom, wlMat));

        const supGeom = new THREE.BufferGeometry();
        supGeom.setAttribute(
          'position',
          new THREE.BufferAttribute(hullBuffers.superstructurePositions, 3)
        );
        const supMat = new THREE.LineBasicMaterial({
          color: 0xe0f2fe,
          transparent: true,
          opacity: 0.95,
          blending: THREE.NormalBlending,
          depthWrite: false
        });
        vessel.add(new THREE.LineSegments(supGeom, supMat));

        const ringGeom = new THREE.RingGeometry(5.6, 5.74, 96);
        const ringMat = new THREE.MeshBasicMaterial({
          color: palette.colorA,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: cfg.wireframe ? 0.34 : 0.18,
          blending: THREE.NormalBlending,
          depthWrite: false
        });
        hullHaloRing = new THREE.Mesh(ringGeom, ringMat);
        hullHaloRing.rotation.x = Math.PI / 2;
        hullHaloRing.position.y = -0.02;
        group.add(hullHaloRing);

        seaGridData = createAnimatedSeaGrid(true);
        group.add(seaGridData.lines);
        group.add(vessel);
        hullVesselGroup = vessel;
      } else {
        switch (cfg.geometry) {
          case 'jackup':
            marineRefs = buildJackupModel(cfg.wireframe);
            break;
          case 'buoy':
            marineRefs = buildMooringBuoyModel(cfg.wireframe);
            break;
          case 'tug':
            marineRefs = buildTugBoatModel(cfg.wireframe);
            break;
          case 'dockGate':
            marineRefs = buildDockGateModel(cfg.wireframe);
            break;
          case 'craneBarge':
          default:
            marineRefs = buildCraneBargeModel(cfg.wireframe);
            break;
        }

        // Animated ocean surface contour waves around floating models (skip seabed-mounted jackup)
        if (cfg.geometry !== 'jackup') {
          seaGridData = createAnimatedSeaGrid(false);
          if (cfg.geometry === 'buoy') {
            seaGridData.lines.position.y = -0.15;
          } else if (cfg.geometry === 'dockGate') {
            seaGridData.lines.position.y = -0.55;
          }
          group.add(seaGridData.lines);
        }

        const isNarrow = container.clientWidth < 900;
        const place = getVesselPlacement(cfg.geometry, isNarrow);
        marineRefs.vessel.scale.setScalar(place.scale);
        group.add(marineRefs.vessel);
      }

      coreContainer = group;
      mainGroup.add(coreContainer);
    };

    // 7. Subtle Sea Mist / Ambient Atmosphere Particles
    const particleCount = SCENE_CONSTANTS.defaultParticleCount;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleSeeds = new Float32Array(particleCount);
    const dustRng = createSeededRandom(2026);

    for (let i = 0; i < particleCount; i++) {
      const radius = 5.0 + dustRng() * 16;
      const theta = dustRng() * Math.PI * 2;
      const phi = (dustRng() - 0.5) * Math.PI;
      particlePositions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * 1.1;
      particlePositions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);
      particleSeeds[i] = dustRng();
    }

    const paintDustColors = (palette: ReturnType<typeof getThemePalette>) => {
      const cA = new THREE.Color(palette.colorA);
      const cB = new THREE.Color(palette.colorB);
      for (let i = 0; i < particleCount; i++) {
        const pick = particleSeeds[i];
        const col = pick > 0.65 ? cA : pick > 0.3 ? _starWhiteColor : cB;
        particleColors[i * 3] = col.r;
        particleColors[i * 3 + 1] = col.g;
        particleColors[i * 3 + 2] = col.b;
      }
      const attr = particleGeometry.getAttribute('color') as THREE.BufferAttribute | undefined;
      if (attr) {
        attr.needsUpdate = true;
      } else {
        particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
      }
    };

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    paintDustColors(initialPalette);

    const particleMat = new THREE.PointsMaterial({
      size: 0.12,
      map: starSpriteTexture,
      alphaTest: 0.01,
      vertexColors: true,
      transparent: true,
      opacity: 0.25,
      blending: THREE.NormalBlending,
      depthWrite: false,
      sizeAttenuation: true
    });
    const particles = new THREE.Points(particleGeometry, particleMat);
    scene.add(particles);

    const applyTheme = () => {
      const palette = getThemePalette(configRef.current.theme);
      _targetColorA.setHex(palette.colorA);
      _targetColorB.setHex(palette.colorB);

      accentLight.color.copy(_targetColorA);
      rimLight.color.copy(_targetColorB);
      paintDustColors(palette);
    };

    rebuildCoreRef.current = rebuildCore;
    applyThemeRef.current = applyTheme;

    rebuildCore();
    applyTheme();

    // 8. Listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      mouseRef.current.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const handleScroll = () => {
      scrollRef.current.targetY = computeScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
    };

    let wasNarrow = initialWidth < 900;
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      bgUniforms.uResolution.value.set(w, h);
      const nowNarrow = w < 900;
      if (nowNarrow !== wasNarrow) {
        wasNarrow = nowNarrow;
        const p = getVesselPlacement(configRef.current.geometry, nowNarrow);
        poseRef.current.offsetX = p.offsetX;
        poseRef.current.offsetY = p.offsetY;
        poseRef.current.dist = p.dist;
        rebuildCore();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // 9. Render Loop
    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsedTime = 0;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      elapsedTime += prefersReducedMotion ? 0 : dt;

      const cfg = configRef.current;
      const palette = getThemePalette(cfg.theme);

      _targetColorA.setHex(palette.colorA);
      _targetColorB.setHex(palette.colorB);
      bgUniforms.uColorA.value.lerp(_targetColorA, 0.08);
      bgUniforms.uColorB.value.lerp(_targetColorB, 0.08);

      const parallaxTargetX = cfg.mouseParallax && !prefersReducedMotion ? mouseRef.current.targetX : 0;
      const parallaxTargetY = cfg.mouseParallax && !prefersReducedMotion ? mouseRef.current.targetY : 0;
      mouseRef.current.x = dampValue(mouseRef.current.x, parallaxTargetX, SCENE_CONSTANTS.mouseLerpFactor);
      mouseRef.current.y = dampValue(mouseRef.current.y, parallaxTargetY, SCENE_CONSTANTS.mouseLerpFactor);
      scrollRef.current.y = dampValue(scrollRef.current.y, scrollRef.current.targetY, SCENE_CONSTANTS.scrollLerpFactor);
      const s = scrollRef.current.y;

      bgUniforms.uTime.value = elapsedTime;
      bgUniforms.uScroll.value = s;
      bgUniforms.uMouse.value.set((mouseRef.current.x + 1) * 0.5, (mouseRef.current.y + 1) * 0.5);

      // Dive atmospheric fog & lighting smoothly deeper as scroll descends
      if (scene.fog instanceof THREE.FogExp2) {
        if (s < 0.5) {
          _workingFogColor.lerpColors(_fogSurfaceColor, _fogTwilightColor, s * 2);
        } else {
          _workingFogColor.lerpColors(_fogTwilightColor, _fogAbyssColor, (s - 0.5) * 2);
        }
        scene.fog.color.copy(_workingFogColor);
        scene.fog.density = 0.011 + s * 0.014;
      }
      hemiLight.intensity = 1.65 - s * 0.65;
      sunLight.intensity = 2.45 - s * 0.9;
      rimLight.intensity = 0.9 + s * 0.45;

      const rotSpeed = cfg.rotationSpeed || 1;
      const isNarrow = container.clientWidth < 900;
      const lerpRate = prefersReducedMotion ? 1 : 0.075;

      if (cfg.geometry === 'hull') {
        const target = getHullPresetPose(cfg.hullView, s);
        const goalOffsetX = isNarrow ? 0 : target.offsetX + 2.35;
        const goalOffsetY = isNarrow ? 1.05 : target.offsetY;
        const goalDist = isNarrow ? target.distance + 12.6 : target.distance + 2.6;

        poseRef.current.rotX = dampValue(poseRef.current.rotX, target.rotX, lerpRate);
        poseRef.current.rotY = dampValue(poseRef.current.rotY, target.rotY, lerpRate);
        poseRef.current.dist = dampValue(poseRef.current.dist, goalDist, lerpRate);
        poseRef.current.offsetX = dampValue(poseRef.current.offsetX, goalOffsetX, lerpRate);
        poseRef.current.offsetY = dampValue(poseRef.current.offsetY, goalOffsetY, lerpRate);

        const sway =
          cfg.hullView === 'free' && !prefersReducedMotion
            ? Math.sin(elapsedTime * 0.25 * rotSpeed) * 0.14
            : 0;
        mainGroup.rotation.x = poseRef.current.rotX + mouseRef.current.y * 0.08;
        mainGroup.rotation.y = poseRef.current.rotY + sway + mouseRef.current.x * 0.14;
        mainGroup.position.set(poseRef.current.offsetX, poseRef.current.offsetY, 0);

        if (hullVesselGroup && !prefersReducedMotion) {
          hullVesselGroup.position.y = Math.sin(elapsedTime * 0.85 * rotSpeed) * 0.06;
          hullVesselGroup.rotation.z = Math.sin(elapsedTime * 0.62 * rotSpeed) * 0.018;
          hullVesselGroup.rotation.x = Math.sin(elapsedTime * 0.5 * rotSpeed) * 0.025;
        }
        if (hullHaloRing) {
          const pulse = 1 + Math.sin(elapsedTime * 1.1) * 0.025;
          hullHaloRing.scale.set(pulse, pulse, 1);
          hullHaloRing.rotation.z = elapsedTime * 0.12 * rotSpeed;
        }
      } else {
        const place = getVesselPlacement(cfg.geometry, isNarrow);
        const modeOverride = getModePoseOverrides(cfg.geometry, cfg.modelMode);
        // Subtle zoom-in and slow turntable drift as visitor scrolls down
        const scrollSpin = modeOverride.freezeSway ? s * 0.25 : s * 1.6;
        const scrollZoom = s * 2.2;
        const sway =
          prefersReducedMotion || modeOverride.freezeSway
            ? 0
            : Math.sin(elapsedTime * 0.28 * rotSpeed) * 0.24;

        const targetRotX = modeOverride.rotX ?? place.rotX;
        const targetRotY = modeOverride.rotY ?? place.rotY;
        const baseTargetDist = isNarrow && modeOverride.dist !== undefined
          ? Math.max(modeOverride.dist + 5.2, place.dist - 1.2)
          : (modeOverride.dist ?? place.dist);
        const targetDist = baseTargetDist - scrollZoom;
        const targetOffsetY = isNarrow
          ? (modeOverride.offsetY !== undefined ? modeOverride.offsetY + 0.85 : place.offsetY)
          : (modeOverride.offsetY ?? place.offsetY);

        poseRef.current.rotX = dampValue(poseRef.current.rotX, targetRotX, lerpRate);
        poseRef.current.rotY = dampValue(poseRef.current.rotY, targetRotY, lerpRate);
        poseRef.current.dist = dampValue(poseRef.current.dist, targetDist, lerpRate);
        poseRef.current.offsetX = dampValue(
          poseRef.current.offsetX,
          isNarrow ? 0 : place.offsetX - s * 1.2,
          lerpRate
        );
        poseRef.current.offsetY = dampValue(poseRef.current.offsetY, targetOffsetY, lerpRate);

        mainGroup.rotation.x = poseRef.current.rotX + mouseRef.current.y * 0.08;
        mainGroup.rotation.y = poseRef.current.rotY + sway + scrollSpin + mouseRef.current.x * 0.16;
        mainGroup.position.set(poseRef.current.offsetX, poseRef.current.offsetY, 0);

        // Live engineering animations unique to each DRS Marine project & selected mode!
        if (marineRefs) {
          const mode = cfg.modelMode;
          if (cfg.geometry === 'craneBarge') {
            if (!prefersReducedMotion) {
              marineRefs.vessel.position.y = Math.sin(elapsedTime * 0.9 * rotSpeed) * 0.08;
              marineRefs.vessel.rotation.z = Math.sin(elapsedTime * 0.65 * rotSpeed) * 0.022;
              marineRefs.vessel.rotation.x = Math.sin(elapsedTime * 0.55 * rotSpeed) * 0.015;
            }
            if (marineRefs.craneTurret) {
              const targetTurretY =
                mode === 'slew'
                  ? Math.PI * 0.5
                  : mode === 'hoist'
                    ? 0.25
                    : prefersReducedMotion
                      ? 0
                      : Math.sin(elapsedTime * 0.45 * rotSpeed) * 0.55;
              marineRefs.craneTurret.rotation.y = dampValue(
                marineRefs.craneTurret.rotation.y,
                targetTurretY,
                0.08
              );
            }
            if (marineRefs.craneHookGroup) {
              const targetHookY =
                mode === 'hoist'
                  ? 2.45 + (prefersReducedMotion ? 0 : Math.sin(elapsedTime * 1.1 * rotSpeed) * 0.14)
                  : mode === 'slew'
                    ? 1.72
                    : 1.92 + (prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.8 * rotSpeed) * 0.18);
              marineRefs.craneHookGroup.position.y = dampValue(
                marineRefs.craneHookGroup.position.y,
                targetHookY,
                0.09
              );
              marineRefs.craneHookGroup.rotation.z = prefersReducedMotion
                ? 0
                : Math.sin(elapsedTime * 0.65 * rotSpeed) * (mode === 'hoist' ? 0.09 : 0.05);
            }
          } else if (cfg.geometry === 'jackup') {
            if (marineRefs.jackupDeck) {
              const targetDeckY =
                mode === 'elevated'
                  ? 2.08
                  : mode === 'floating'
                    ? 0.56
                    : mode === 'spudcans'
                      ? 1.95
                      : 1.3 + (prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.55 * rotSpeed) * 0.65);
              marineRefs.jackupDeck.position.y = dampValue(
                marineRefs.jackupDeck.position.y,
                targetDeckY,
                0.075
              );
            }
          } else if (cfg.geometry === 'buoy') {
            if (marineRefs.buoyBody && !prefersReducedMotion) {
              const amp = mode === 'storm' ? 2.1 : mode === 'calm' ? 0.35 : 1.0;
              marineRefs.buoyBody.position.y = Math.sin(elapsedTime * 1.15 * rotSpeed * (mode === 'storm' ? 1.4 : 1)) * 0.15 * amp;
              marineRefs.buoyBody.rotation.z = Math.sin(elapsedTime * 0.85 * rotSpeed * (mode === 'storm' ? 1.35 : 1)) * 0.09 * amp;
              marineRefs.buoyBody.rotation.x = Math.cos(elapsedTime * 0.72 * rotSpeed * (mode === 'storm' ? 1.35 : 1)) * 0.07 * amp;
            }
          } else if (cfg.geometry === 'tug') {
            const aheadMult = mode === 'ahead' ? 1.85 : 1.0;
            if (!prefersReducedMotion) {
              marineRefs.vessel.position.y = Math.sin(elapsedTime * 1.1 * rotSpeed * aheadMult) * (mode === 'ahead' ? 0.14 : 0.1);
              marineRefs.vessel.rotation.z = Math.sin(elapsedTime * 0.8 * rotSpeed * aheadMult) * 0.032;
              marineRefs.vessel.rotation.x =
                mode === 'ahead'
                  ? -0.055 + Math.cos(elapsedTime * 0.8 * rotSpeed) * 0.018
                  : Math.cos(elapsedTime * 0.65 * rotSpeed) * 0.025;
            }
            if (marineRefs.wakeRings && !prefersReducedMotion) {
              marineRefs.wakeRings.forEach((ring, i) => {
                const phase = (elapsedTime * 0.55 * rotSpeed * aheadMult + i * 0.33) % 1;
                ring.scale.setScalar(0.8 + phase * (mode === 'ahead' ? 1.65 : 1.15));
                const mat = ring.material as THREE.MeshBasicMaterial;
                mat.opacity = (1 - phase) * (mode === 'ahead' ? 0.68 : 0.45);
              });
            }
          } else if (cfg.geometry === 'dockGate') {
            if (marineRefs.gateLeaf) {
              const targetGateRot =
                mode === 'closed'
                  ? 0
                  : mode === 'open'
                    ? 0.92
                    : mode === 'elevation'
                      ? 0.08
                      : prefersReducedMotion
                        ? 0
                        : Math.sin(elapsedTime * 0.42 * rotSpeed) * 0.08;
              marineRefs.gateLeaf.rotation.y = dampValue(
                marineRefs.gateLeaf.rotation.y,
                targetGateRot,
                0.08
              );
            }
          }
        }
      }

      // Animated ocean surface contour waves
      if (seaGridData) {
        const posArr = seaGridData.positions;
        const colAttr = seaGridData.lines.geometry.getAttribute('color') as THREE.BufferAttribute;
        const colArr = colAttr.array as Float32Array;
        const base = seaGridData.baseXZ;
        const fade = seaGridData.fadeWeights;
        const vCount = fade.length;
        for (let i = 0; i < vCount; i++) {
          const bx = base[i * 2];
          const bz = base[i * 2 + 1];
          const wave =
            0.09 * Math.sin(bx * 0.72 + bz * 0.45 + elapsedTime * 1.1 * rotSpeed) +
            0.055 * Math.sin(bx * 0.31 - bz * 0.88 + elapsedTime * 0.75 * rotSpeed);
          posArr[i * 3 + 1] = wave;
          const w = fade[i];
          colArr[i * 3] = 0.56 * w;
          colArr[i * 3 + 1] = 0.84 * w;
          colArr[i * 3 + 2] = 0.99 * w;
        }
        seaGridData.lines.geometry.attributes.position.needsUpdate = true;
        colAttr.needsUpdate = true;
      }

      camera.position.set(mouseRef.current.x * 0.4, mouseRef.current.y * 0.22, poseRef.current.dist);
      camera.lookAt(0, 0, 0);

      particles.rotation.y = elapsedTime * 0.02 * rotSpeed + mouseRef.current.x * 0.06;
      particles.rotation.x = elapsedTime * 0.01 * rotSpeed + mouseRef.current.y * 0.04;

      renderer.autoClear = false;
      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();
    setSceneReady(true);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      disposeObject3D(coreContainer);
      bgGeometry.dispose();
      bgMaterial.dispose();
      particleGeometry.dispose();
      particleMat.dispose();
      starSpriteTexture.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="webgl-canvas-container"
      data-scene-ready={sceneReady ? 'true' : 'false'}
      data-geometry={config.geometry}
      data-hull-view={config.hullView}
      data-model-mode={config.modelMode}
      data-theme={config.theme}
      data-wireframe={config.wireframe ? 'on' : 'off'}
      data-speed={config.rotationSpeed.toFixed(1)}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#063E68]"
      aria-hidden="true"
    >
      {contextLost && (
        <div
          className="w-full h-full"
          style={{
            background:
              'linear-gradient(180deg, #1285CC 0%, #074575 45%, #021832 80%, #000B18 100%)'
          }}
        />
      )}
    </div>
  );
};
