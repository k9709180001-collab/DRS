import * as THREE from 'three';

export interface MarineModelAnimationRefs {
  vessel: THREE.Group;
  craneTurret?: THREE.Group;
  craneHookGroup?: THREE.Group;
  jackupDeck?: THREE.Group;
  buoyBody?: THREE.Group;
  buoyChainLine?: THREE.Line;
  gateLeaf?: THREE.Group;
  wakeRings?: THREE.Mesh[];
}

function makeMat(
  color: number,
  wireframe: boolean,
  opts?: { metalness?: number; roughness?: number; transparent?: boolean; opacity?: number; side?: THREE.Side }
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    wireframe,
    metalness: opts?.metalness ?? 0.35,
    roughness: opts?.roughness ?? 0.45,
    transparent: opts?.transparent ?? false,
    opacity: opts?.opacity ?? 1,
    side: opts?.side ?? THREE.FrontSide
  });
}

function createBuoyStressTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // FEA stress distribution matching DRS-26-10-09 buoy plot (blue low -> cyan -> green -> red peak at center eye)
    const cx = size / 2;
    const cy = size / 2;
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, size * 0.52);
    grad.addColorStop(0.0, '#dc2626'); // Peak 86 MPa at center mooring collar
    grad.addColorStop(0.11, '#f97316');
    grad.addColorStop(0.22, '#06b6d4');
    grad.addColorStop(0.45, '#1d4ed8');
    grad.addColorStop(1.0, '#1e3a8a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle radial stiffener rib contour lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * size * 0.5, cy + Math.sin(ang) * size * 0.5);
      ctx.stroke();
    }

    // 4 dark inspection hatch circles
    ctx.fillStyle = '#0b1d4a';
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const hx = cx + Math.cos(ang) * size * 0.3;
      const hy = cy + Math.sin(ang) * size * 0.3;
      ctx.beginPath();
      ctx.arc(hx, hy, 22, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 1. Offshore Heavy-Lift Crane Barge (based on DRS hero concept 6_-_Copy_930544e9.png)
 */
export function buildCraneBargeModel(wireframe: boolean): MarineModelAnimationRefs {
  const vessel = new THREE.Group();

  const lowerHullMat = makeMat(0x991b1b, wireframe, { roughness: 0.5, metalness: 0.25 }); // Crimson antifouling
  const sideHullMat = makeMat(0x0f172a, wireframe, { roughness: 0.42, metalness: 0.45 }); // Dark marine steel
  const deckMat = makeMat(0x166534, wireframe, { roughness: 0.65, metalness: 0.15 }); // Offshore green non-slip deck
  const whiteMat = makeMat(0xf8fafc, wireframe, { roughness: 0.35, metalness: 0.2 });
  const glassMat = makeMat(0x0284c7, wireframe, { roughness: 0.15, metalness: 0.8 });
  const craneYellowMat = makeMat(0xd97706, wireframe, { roughness: 0.32, metalness: 0.55 });
  const darkMetalMat = makeMat(0x1e293b, wireframe, { roughness: 0.4, metalness: 0.7 });
  const accentRedMat = makeMat(0xdc2626, wireframe, { roughness: 0.35, metalness: 0.4 });
  const railMat = makeMat(0xfacc15, wireframe, { roughness: 0.5, metalness: 0.3 });

  // Lower submerged hull (crimson)
  const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.42, 3.0), lowerHullMat);
  lowerHull.position.set(0, -0.22, 0);
  vessel.add(lowerHull);

  // Main pontoon hull (dark steel)
  const mainHull = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.62, 3.15), sideHullMat);
  mainHull.position.set(0, 0.28, 0);
  vessel.add(mainHull);

  // Working deck plate (green non-slip)
  const deck = new THREE.Mesh(new THREE.BoxGeometry(8.88, 0.08, 3.04), deckMat);
  deck.position.set(0, 0.62, 0);
  vessel.add(deck);

  // Bow chamfered plate & anchor skegs
  const bowRamp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.55, 3.12), sideHullMat);
  bowRamp.position.set(4.55, 0.26, 0);
  bowRamp.rotation.z = 0.28;
  vessel.add(bowRamp);

  // Side rubber tire fenders (4 pairs each side like the real render)
  const fenderGeom = new THREE.TorusGeometry(0.14, 0.055, 8, 16);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const xBase = -3.1 + i * 2.05;
      for (const dx of [-0.17, 0.17]) {
        const tire = new THREE.Mesh(fenderGeom, whiteMat);
        tire.position.set(xBase + dx, 0.28, side * 1.6);
        vessel.add(tire);
      }
    }
    // Yellow deck safety perimeter rail
    const rail = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.05, 0.05), railMat);
    rail.position.set(0, 0.86, side * 1.48);
    vessel.add(rail);
  }

  // 3-tier white accommodation superstructure on aft (-X) side
  const tier1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.62, 2.35), whiteMat);
  tier1.position.set(-3.15, 0.96, 0);
  vessel.add(tier1);
  const tier2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.58, 2.1), whiteMat);
  tier2.position.set(-3.18, 1.56, 0);
  vessel.add(tier2);
  const tier3 = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.52, 1.85), whiteMat);
  tier3.position.set(-3.2, 2.1, 0);
  vessel.add(tier3);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45, 1.98), whiteMat);
  bridge.position.set(-3.15, 2.58, 0);
  vessel.add(bridge);

  // Bridge panoramic windows strip & lower deck cabin windows
  const bridgeWin = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.15, 1.65), glassMat);
  bridgeWin.position.set(-3.12, 2.65, 0);
  vessel.add(bridgeWin);
  for (const [wy, ww, wd] of [
    [1.04, 1.84, 2.39],
    [1.62, 1.64, 2.14],
    [2.14, 1.46, 1.89]
  ] as [number, number, number][]) {
    const winStrip = new THREE.Mesh(new THREE.BoxGeometry(ww * 0.72, 0.11, wd), darkMetalMat);
    winStrip.position.set(-3.15, wy, 0);
    vessel.add(winStrip);
  }

  // Navigation radar mast on bridge roof
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 0.95, 8), whiteMat);
  mast.position.set(-3.2, 3.24, 0);
  vessel.add(mast);
  const radarBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.68), accentRedMat);
  radarBar.position.set(-3.2, 3.48, 0);
  vessel.add(radarBar);

  // Deck equipment modules, containers & winches
  const mod1 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.72, 1.1), whiteMat);
  mod1.position.set(-0.95, 1.0, -0.55);
  vessel.add(mod1);
  const mod2 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, 0.95), whiteMat);
  mod2.position.set(1.95, 1.06, -0.52);
  vessel.add(mod2);
  const winch1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.36, 0.62), accentRedMat);
  winch1.position.set(0.25, 0.82, 0.95);
  vessel.add(winch1);
  const winch2 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.36, 0.62), accentRedMat);
  winch2.position.set(3.25, 0.82, -0.7);
  vessel.add(winch2);

  // Twin curved white stern/bow fairlead arches (iconic detail from DRS render)
  const archGeom = new THREE.TorusGeometry(0.45, 0.09, 8, 20, Math.PI * 0.72);
  for (const dz of [-0.55, 0.55]) {
    const arch = new THREE.Mesh(archGeom, whiteMat);
    arch.position.set(4.1, 0.68, dz);
    arch.rotation.z = -0.2;
    vessel.add(arch);
  }

  // Heavy-lift Yellow Pedestal Crane (animated slewing turret + hook!)
  const craneBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 1.15, 16), craneYellowMat);
  craneBase.position.set(0.4, 1.2, 0.42);
  vessel.add(craneBase);

  const craneTurret = new THREE.Group();
  craneTurret.position.set(0.4, 1.8, 0.42);
  vessel.add(craneTurret);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.75, 0.9), craneYellowMat);
  cab.position.set(-0.1, 0.35, 0);
  craneTurret.add(cab);
  const cabWin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.94), darkMetalMat);
  cabWin.position.set(0.18, 0.42, 0);
  craneTurret.add(cabWin);

  const boomHouse = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.25, 0.72), craneYellowMat);
  boomHouse.position.set(0.25, 0.98, 0);
  craneTurret.add(boomHouse);

  // Inclined main crane boom extending forward-upward
  const boom = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.36, 0.42), craneYellowMat);
  boom.position.set(1.65, 1.48, 0);
  boom.rotation.z = 0.28;
  craneTurret.add(boom);

  // Top crane sheave head
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.46, 14), darkMetalMat);
  head.rotation.x = Math.PI / 2;
  head.position.set(3.22, 1.95, 0);
  craneTurret.add(head);

  // Hoist cables & animated suspended offshore load block
  const craneHookGroup = new THREE.Group();
  craneHookGroup.position.set(3.22, 1.92, 0);
  craneTurret.add(craneHookGroup);

  const cableMat = new THREE.LineBasicMaterial({ color: 0x0f172a });
  const cableGeom = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, -0.06),
    new THREE.Vector3(0, -1.65, -0.06),
    new THREE.Vector3(0, 0, 0.06),
    new THREE.Vector3(0, -1.65, 0.06)
  ]);
  craneHookGroup.add(new THREE.LineSegments(cableGeom, cableMat));

  const hookBlock = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.26), accentRedMat);
  hookBlock.position.set(0, -1.78, 0);
  craneHookGroup.add(hookBlock);

  const cargoFrame = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 0.65), makeMat(0x0284c7, wireframe));
  cargoFrame.position.set(0, -2.28, 0);
  craneHookGroup.add(cargoFrame);

  // Wireframe blueprint edges on hull for engineering polish
  if (!wireframe) {
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.4 });
    vessel.add(new THREE.LineSegments(new THREE.EdgesGeometry(mainHull.geometry), edgeMat)).position.copy(mainHull.position);
  }

  return { vessel, craneTurret, craneHookGroup };
}

/**
 * 2. Modular Jack-Up Barge (Elevated Analysis FEA model 12_1376a02f.jpg)
 */
export function buildJackupModel(wireframe: boolean): MarineModelAnimationRefs {
  const vessel = new THREE.Group();

  const legMat = makeMat(0x0284c7, wireframe, { roughness: 0.3, metalness: 0.65 }); // Signature FEA blue steel legs
  const matGreen = makeMat(0x16a34a, wireframe, { roughness: 0.5, metalness: 0.35 }); // Spudcan mudmats & deck skids
  const hullSideMat = makeMat(0x6d28d9, wireframe, { roughness: 0.4, metalness: 0.4 }); // Deep structural violet/slate
  const deckRedMat = makeMat(0xb91c1c, wireframe, { roughness: 0.42, metalness: 0.35 }); // FEA stress-plate crimson deck
  const jackHouseMat = makeMat(0xea580c, wireframe, { roughness: 0.35, metalness: 0.5 });

  // 4 cylindrical steel legs + circular green spudcans resting on seabed plane
  const legCoords: [number, number][] = [
    [-2.5, -1.55],
    [2.5, -1.55],
    [-2.5, 1.55],
    [2.5, 1.55]
  ];

  for (const [lx, lz] of legCoords) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 6.2, 16), legMat);
    leg.position.set(lx, 0.55, lz);
    vessel.add(leg);

    // Circular spudcan footing
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.68, 0.28, 18), matGreen);
    pad.position.set(lx, -2.55, lz);
    vessel.add(pad);

    // Bracing collars along leg
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 12), jackHouseMat);
    collar.position.set(lx, 0, lz);
    vessel.add(collar);
  }

  // Animated elevating deck pontoon
  const jackupDeck = new THREE.Group();
  jackupDeck.position.y = 1.65;
  vessel.add(jackupDeck);

  const deckBody = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.72, 3.65), hullSideMat);
  jackupDeck.add(deckBody);

  const topPlate = new THREE.Mesh(new THREE.BoxGeometry(5.64, 0.12, 3.68), deckRedMat);
  topPlate.position.y = 0.4;
  jackupDeck.add(topPlate);

  // Twin green structural skid girders on top (matching FEA screenshot 12_1376a02f.jpg)
  for (const dz of [-0.55, 0.55]) {
    const girder = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 0.22), matGreen);
    girder.position.set(0.2, 0.52, dz);
    jackupDeck.add(girder);
  }

  // 4 jack-house leg guides
  for (const [lx, lz] of legCoords) {
    const guide = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.05, 0.68), jackHouseMat);
    guide.position.set(lx, 0.22, lz);
    jackupDeck.add(guide);
  }

  // Crisp FEA structural mesh grid lines over deck
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.45 });
  jackupDeck.add(new THREE.LineSegments(new THREE.EdgesGeometry(deckBody.geometry), edgeMat));

  // Seabed reference grid plane
  const seabedGrid = new THREE.GridHelper(9.5, 10, 0x0284c7, 0x7dd3fc);
  seabedGrid.position.y = -2.68;
  vessel.add(seabedGrid);

  return { vessel, jackupDeck };
}

/**
 * 3. 4 m Steel Mooring Buoy FEA Model (based on DRS-26-10-09 & 17_acdef2da.jpg)
 */
export function buildMooringBuoyModel(wireframe: boolean): MarineModelAnimationRefs {
  const vessel = new THREE.Group();
  const buoyBody = new THREE.Group();
  vessel.add(buoyBody);

  const stressTex = createBuoyStressTexture();
  const cylMat = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    metalness: 0.45,
    roughness: 0.35,
    wireframe
  });
  const topPlateMat = new THREE.MeshStandardMaterial({
    map: stressTex,
    metalness: 0.35,
    roughness: 0.3,
    wireframe
  });
  const coneMat = makeMat(0x1e3a8a, wireframe, { roughness: 0.42, metalness: 0.45 });
  const padeyeMat = makeMat(0xea580c, wireframe, { roughness: 0.3, metalness: 0.6 });
  const maxRingMat = makeMat(0xdc2626, wireframe, { roughness: 0.3, metalness: 0.5 });

  // Upper 4 m diameter cylinder
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 2.05, 36), [
    cylMat,
    topPlateMat,
    coneMat
  ]);
  drum.position.y = 0.25;
  buoyBody.add(drum);

  // Tapered lower cone skirt
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 0.72, 1.85, 36), coneMat);
  skirt.position.y = -1.7;
  buoyBody.add(skirt);

  // Central mooring bollard swivel stem + red stress collar (peak 86 MPa zone)
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.58, 0.14, 24), maxRingMat);
  collar.position.y = 1.32;
  buoyBody.add(collar);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.78, 18), makeMat(0x0284c7, wireframe));
  stem.position.y = 1.7;
  buoyBody.add(stem);

  const crossPin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.95, 12), padeyeMat);
  crossPin.rotation.z = Math.PI / 2;
  crossPin.position.y = 1.82;
  buoyBody.add(crossPin);

  // 4 outer lifting padeyes
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const lug = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.055, 8, 16, Math.PI), padeyeMat);
    lug.position.set(Math.cos(ang) * 1.92, 1.32, Math.sin(ang) * 1.92);
    lug.rotation.y = -ang + Math.PI / 2;
    buoyBody.add(lug);
  }

  // Mooring FEA wireframe ribs overlay
  const cage = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.CylinderGeometry(2.17, 2.17, 2.08, 16)),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
  );
  cage.position.y = 0.25;
  buoyBody.add(cage);

  // Animated catenary mooring chain descending toward seabed anchor ring
  const chainPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    chainPoints.push(
      new THREE.Vector3(t * 2.8, -2.62 - Math.pow(t, 0.72) * 1.55, Math.sin(t * Math.PI) * 0.15)
    );
  }
  const chainGeom = new THREE.BufferGeometry().setFromPoints(chainPoints);
  const chainMat = new THREE.LineBasicMaterial({ color: 0x0f172a });
  const buoyChainLine = new THREE.Line(chainGeom, chainMat);
  vessel.add(buoyChainLine);

  const anchor = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.09, 8, 20), padeyeMat);
  anchor.rotation.x = Math.PI / 2;
  anchor.position.set(2.8, -4.15, 0);
  vessel.add(anchor);

  return { vessel, buoyBody, buoyChainLine };
}

/**
 * 4. Harbour Tug Boat ("Tug 2" based on 5_821c9518.jpg)
 */
export function buildTugBoatModel(wireframe: boolean): MarineModelAnimationRefs {
  const vessel = new THREE.Group();

  const hullMat = makeMat(0x0f172a, wireframe, { roughness: 0.42, metalness: 0.45 });
  const lowerMat = makeMat(0xb91c1c, wireframe, { roughness: 0.48, metalness: 0.25 });
  const whiteMat = makeMat(0xf8fafc, wireframe, { roughness: 0.35, metalness: 0.2 });
  const funnelOrange = makeMat(0xea580c, wireframe, { roughness: 0.35, metalness: 0.35 });
  const funnelSky = makeMat(0x0284c7, wireframe, { roughness: 0.35, metalness: 0.35 });
  const glassMat = makeMat(0x0369a1, wireframe, { roughness: 0.15, metalness: 0.85 });
  const tireMat = makeMat(0x1e293b, wireframe, { roughness: 0.85, metalness: 0.1 });

  // Compact wide hull shape extruded vertically for real tug proportions
  const shape = new THREE.Shape();
  shape.moveTo(-2.8, -1.22);
  shape.lineTo(1.5, -1.28);
  shape.quadraticCurveTo(3.05, -1.1, 3.25, 0);
  shape.quadraticCurveTo(3.05, 1.1, 1.5, 1.28);
  shape.lineTo(-2.8, 1.22);
  shape.quadraticCurveTo(-3.15, 1.12, -3.15, 0);
  shape.quadraticCurveTo(-3.15, -1.12, -2.8, -1.22);

  const hullGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.85, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2 });
  hullGeo.rotateX(-Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, hullMat);
  hull.position.y = -0.15;
  vessel.add(hull);

  // Lower red waterline hull strip
  const subHullGeo = hullGeo.clone();
  const subHull = new THREE.Mesh(subHullGeo, lowerMat);
  subHull.scale.set(0.98, 0.38, 0.98);
  subHull.position.y = -0.45;
  vessel.add(subHull);

  // Bow & side rubber tire fenders
  const tireGeo = new THREE.TorusGeometry(0.18, 0.075, 8, 14);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.position.set(-2.0 + i * 0.95, 0.36, side * 1.32);
      vessel.add(tire);
    }
  }
  // Cylindrical bow push fender
  const bowFender = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.1, 14), tireMat);
  bowFender.rotation.x = Math.PI / 2;
  bowFender.position.set(3.26, 0.38, 0);
  vessel.add(bowFender);

  // White deckhouse + wheelhouse
  const house = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.9, 1.72), whiteMat);
  house.position.set(0.35, 1.15, 0);
  vessel.add(house);
  const houseStripe = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.12, 1.76), funnelSky);
  houseStripe.position.set(0.35, 0.92, 0);
  vessel.add(houseStripe);
  const houseWin = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.16, 1.76), tireMat);
  houseWin.position.set(0.45, 1.32, 0);
  vessel.add(houseWin);
  const wheel = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.85, 1.48), whiteMat);
  wheel.position.set(0.82, 2.02, 0);
  vessel.add(wheel);
  const roofVisor = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.08, 1.62), funnelOrange);
  roofVisor.position.set(0.84, 2.46, 0);
  vessel.add(roofVisor);
  const win = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.3, 1.52), glassMat);
  win.position.set(0.86, 2.15, 0);
  vessel.add(win);

  // Iconic orange + sky blue banded funnel (from Tug 2 photo!)
  const funnelLow = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.48, 0.65, 16), funnelOrange);
  funnelLow.position.set(-0.52, 1.92, 0);
  vessel.add(funnelLow);
  const funnelTop = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.38, 0.48, 16), funnelSky);
  funnelTop.position.set(-0.52, 2.48, 0);
  vessel.add(funnelTop);

  // Radar mast above wheelhouse
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, 1.45, 8), makeMat(0xf59e0b, wireframe));
  mast.position.set(0.82, 3.15, 0);
  vessel.add(mast);
  const crossYard = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.92), whiteMat);
  crossYard.position.set(0.82, 3.55, 0);
  vessel.add(crossYard);

  // Stern towing arch & winch
  const winch = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.8, 12), funnelOrange);
  winch.rotation.x = Math.PI / 2;
  winch.position.set(-1.95, 0.95, 0);
  vessel.add(winch);

  const wakeRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const r = new THREE.Mesh(
      new THREE.RingGeometry(0.45 + i * 0.4, 0.56 + i * 0.4, 24, 1, Math.PI * 0.65, Math.PI * 0.7),
      new THREE.MeshBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.4 - i * 0.1, side: THREE.DoubleSide })
    );
    r.rotation.x = -Math.PI / 2;
    r.position.set(-3.1 - i * 0.5, -0.05, 0);
    vessel.add(r);
    wakeRings.push(r);
  }

  return { vessel, wakeRings };
}

/**
 * 5. Structural Steel Dock Gate (based on 6_60702eb2.jpg)
 */
export function buildDockGateModel(wireframe: boolean): MarineModelAnimationRefs {
  const vessel = new THREE.Group();

  const steelDark = makeMat(0x0f172a, wireframe, { roughness: 0.45, metalness: 0.6 });
  const girderWhite = makeMat(0xf8fafc, wireframe, { roughness: 0.35, metalness: 0.3 });
  const concreteMat = makeMat(0x94a3b8, wireframe, { roughness: 0.85, metalness: 0.05 });
  const railMat = makeMat(0x0284c7, wireframe, { roughness: 0.4, metalness: 0.55 });

  // Left and right concrete quay walls
  const leftQuay = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.8, 2.2), concreteMat);
  leftQuay.position.set(-3.75, 0.35, 0);
  vessel.add(leftQuay);

  const rightQuay = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.8, 2.2), concreteMat);
  rightQuay.position.set(3.75, 0.35, 0);
  vessel.add(rightQuay);

  // Articulated steel caisson gate leaf
  const gateLeaf = new THREE.Group();
  vessel.add(gateLeaf);

  const mainPlate = new THREE.Mesh(new THREE.BoxGeometry(6.3, 2.35, 0.32), steelDark);
  mainPlate.position.set(0, 0.15, 0);
  gateLeaf.add(mainPlate);

  // 3 iconic horizontal white-capped stiffening girders (matching real photo!)
  for (const gy of [-0.62, 0.18, 0.98]) {
    const girder = new THREE.Mesh(new THREE.BoxGeometry(6.36, 0.16, 0.92), steelDark);
    girder.position.set(0, gy, 0.25);
    gateLeaf.add(girder);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(6.38, 0.08, 0.12), girderWhite);
    cap.position.set(0, gy, 0.72);
    gateLeaf.add(cap);
  }

  // Vertical steel web stiffeners & cross braces
  for (let i = -2; i <= 2; i++) {
    const web = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.3, 0.78), steelDark);
    web.position.set(i * 1.35, 0.15, 0.24);
    gateLeaf.add(web);
  }

  // Top walkway bridge deck + handrail stanchions
  const walkway = new THREE.Mesh(new THREE.BoxGeometry(6.45, 0.12, 1.05), girderWhite);
  walkway.position.set(0, 1.38, 0.2);
  gateLeaf.add(walkway);

  const topRail = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.05, 0.05), railMat);
  topRail.position.set(0, 2.02, 0.65);
  gateLeaf.add(topRail);

  for (let i = -4; i <= 4; i++) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.64, 6), railMat);
    post.position.set(i * 0.75, 1.7, 0.65);
    gateLeaf.add(post);
  }

  return { vessel, gateLeaf };
}
