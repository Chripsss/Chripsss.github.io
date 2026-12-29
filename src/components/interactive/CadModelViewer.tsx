import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RotateCcw, Pause, Play, Box, Layers, Eye, Shield } from 'lucide-react';

export interface CadModelViewerProps {
  /** Optional path to a `.glb` / `.gltf` file inside `public/models/` (e.g. `./models/my-assembly.glb`). */
  modelUrl?: string;
  /** Title displayed in the viewer header. */
  title?: string;
  /** Optional secondary subtitle. */
  subtitle?: string;
  className?: string;
}

type ViewMode = 'cutaway' | 'xray' | 'solid';

interface XrayMaterialEntry {
  material: THREE.MeshStandardMaterial;
  solidOpacity: number;
  xrayOpacity: number;
  solidRoughness: number;
  xrayRoughness: number;
  solidDepthWrite: boolean;
  xrayDepthWrite: boolean;
}

interface CathodeRig {
  root: THREE.Group;
  edgeGroup: THREE.Group;
  cutawayGroup: THREE.Group;
  cutawayEdgeGroup: THREE.Group;
  solidGroup: THREE.Group;
  solidEdgeGroup: THREE.Group;
  fieldLinesGroup: THREE.Group;
  xrayMaterials: XrayMaterialEntry[];
  plasmaCoreMat: THREE.MeshStandardMaterial;
  plasmaHaloMat: THREE.MeshBasicMaterial;
  plasmaOuterHaloMat: THREE.MeshBasicMaterial;
  plasmaCoreMesh: THREE.Mesh;
  plasmaHaloMesh: THREE.Mesh;
  plasmaOuterHaloMesh: THREE.Mesh;
  plasmaLight: THREE.PointLight;
}

const CUTAWAY_PHI_START = Math.PI * 0.5;
const CUTAWAY_PHI_LENGTH = Math.PI * 1.5;

const DEFAULT_CAMERA_POS: [number, number, number] = [7.4, 4.3, 7.6];
const DEFAULT_TARGET: [number, number, number] = [0, 0.08, 0];

function addCadEdges(
  mesh: THREE.Mesh,
  edgeLineGroup: THREE.Group,
  edgeMat: THREE.LineBasicMaterial,
  thresholdAngle = 22
) {
  const eGeom = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const lines = new THREE.LineSegments(eGeom, edgeMat);
  lines.position.copy(mesh.position);
  lines.rotation.copy(mesh.rotation);
  lines.scale.copy(mesh.scale);
  edgeLineGroup.add(lines);
}

/** Converts a closed CCW `[r, y]` cross-section profile into Vector2 array for LatheGeometry. */
function toLathePoints(profile: ReadonlyArray<readonly [number, number]>): THREE.Vector2[] {
  const pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.001), y));
  // Ensure closed loop
  const first = pts[0];
  const last = pts[pts.length - 1];
  if (first.distanceToSquared(last) > 1e-8) {
    pts.push(first.clone());
  }
  return pts;
}

/** Builds outward-facing machined cross-section end-caps matching a 270° LatheGeometry cutaway. */
function createSectionCaps(
  profile: ReadonlyArray<readonly [number, number]>,
  material: THREE.Material,
  edgeMat: THREE.LineBasicMaterial,
  edgeGroup: THREE.Group,
  parent: THREE.Group,
  threshold = 18
) {
  // Cap A at phi = π/2 (+X half-plane, z = 0): outward normal faces +Z
  const shapeA = new THREE.Shape();
  profile.forEach(([r, y], idx) => {
    if (idx === 0) shapeA.moveTo(r, y);
    else shapeA.lineTo(r, y);
  });
  shapeA.closePath();

  const geomA = new THREE.ShapeGeometry(shapeA);
  const capA = new THREE.Mesh(geomA, material);
  parent.add(capA);
  addCadEdges(capA, edgeGroup, edgeMat, threshold);

  // Cap B at phi = 2π (+Z half-plane, x = 0): mirror X and reverse order so CCW stays outward (+X after +90° Y-rot)
  const shapeB = new THREE.Shape();
  for (let i = profile.length - 1; i >= 0; i--) {
    const [r, y] = profile[i];
    if (i === profile.length - 1) shapeB.moveTo(-r, y);
    else shapeB.lineTo(-r, y);
  }
  shapeB.closePath();

  const geomB = new THREE.ShapeGeometry(shapeB);
  const capB = new THREE.Mesh(geomB, material);
  capB.rotation.y = Math.PI * 0.5;
  parent.add(capB);
  addCadEdges(capB, edgeGroup, edgeMat, threshold);
}

/** Evaluates the sculpted top surface height of the 2-inch target including its concentric erosion racetrack groove. */
function evaluateTargetTopY(r: number): number {
  const racetrackCenter = 0.88;
  const racetrackSigma = 0.21;
  const racetrackMaxDepth = 0.145;
  const d = (r - racetrackCenter) / racetrackSigma;
  const groove = racetrackMaxDepth * Math.exp(-0.5 * d * d);
  const outerChamfer = r > 1.71 ? ((r - 1.71) / 0.07) * 0.036 : 0;
  return 1.44 - groove - outerChamfer;
}

/** Applies subtle vertex-color darkening/violet-slate etch tone inside the sputter erosion racetrack. */
function applyTargetRacetrackColors(geometry: THREE.BufferGeometry) {
  const pos = geometry.getAttribute('position');
  const colors = new Float32Array(pos.count * 3);
  const pristine = new THREE.Color('#EFECE6');
  const etched = new THREE.Color('#C4BED6');
  const sideTone = new THREE.Color('#DFDCD5');
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);

    if (y > 1.24) {
      const d = (r - 0.88) / 0.24;
      const etchFactor = Math.exp(-0.5 * d * d);
      tmp.copy(pristine).lerp(etched, etchFactor * 0.92);
    } else {
      tmp.copy(sideTone);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

/**
 * Builds a detailed, photorealistic engineering cutaway procedural model of Christian's
 * ongoing 2-Inch Planar RF Magnetron Sputter Cathode CAD assembly.
 */
function buildProceduralMagnetronCathode(): CathodeRig {
  const root = new THREE.Group();
  const edgeGroup = new THREE.Group();

  // Mode-switched groups
  const cutawayGroup = new THREE.Group();
  const cutawayEdgeGroup = new THREE.Group();
  const solidGroup = new THREE.Group();
  const solidEdgeGroup = new THREE.Group();
  const fieldLinesGroup = new THREE.Group();

  root.add(cutawayGroup, solidGroup, fieldLinesGroup);
  edgeGroup.add(cutawayEdgeGroup, solidEdgeGroup);

  const xrayMaterials: XrayMaterialEntry[] = [];
  const registerXray = (
    material: THREE.MeshStandardMaterial,
    xrayOpacity: number,
    xrayRoughness = 0.18
  ) => {
    xrayMaterials.push({
      material,
      solidOpacity: material.opacity,
      xrayOpacity,
      solidRoughness: material.roughness,
      xrayRoughness,
      solidDepthWrite: material.depthWrite,
      xrayDepthWrite: false,
    });
    return material;
  };

  // --- Physical Engineering Materials ---
  const matSteelFlange = new THREE.MeshStandardMaterial({
    color: '#C7CFD9',
    metalness: 0.88,
    roughness: 0.25,
  });
  const matSteelDark = new THREE.MeshStandardMaterial({
    color: '#64748B',
    metalness: 0.82,
    roughness: 0.34,
  });
  const matBoltSteel = new THREE.MeshStandardMaterial({
    color: '#E2E8F0',
    metalness: 0.92,
    roughness: 0.2,
  });
  const matSocketDark = new THREE.MeshStandardMaterial({
    color: '#1E293B',
    metalness: 0.65,
    roughness: 0.5,
  });
  const matCopper = new THREE.MeshStandardMaterial({
    color: '#C97B48',
    metalness: 0.88,
    roughness: 0.22,
  });
  const matCopperCut = new THREE.MeshStandardMaterial({
    color: '#B86938',
    metalness: 0.84,
    roughness: 0.28,
  });
  const matAlumina = new THREE.MeshStandardMaterial({
    color: '#F3F1EC',
    metalness: 0.04,
    roughness: 0.52,
  });
  const matPeek = new THREE.MeshStandardMaterial({
    color: '#2A2736',
    metalness: 0.1,
    roughness: 0.62,
  });
  const matIronYoke = new THREE.MeshStandardMaterial({
    color: '#434C5E',
    metalness: 0.86,
    roughness: 0.38,
  });
  const matMagnetBody = new THREE.MeshStandardMaterial({
    color: '#9BA5B4',
    metalness: 0.9,
    roughness: 0.26,
  });
  const matNorthPole = new THREE.MeshStandardMaterial({
    color: '#DC2626',
    emissive: '#7F1D1D',
    emissiveIntensity: 0.14,
    metalness: 0.52,
    roughness: 0.28,
  });
  const matSouthPole = new THREE.MeshStandardMaterial({
    color: '#2563EB',
    emissive: '#1E3A8A',
    emissiveIntensity: 0.14,
    metalness: 0.52,
    roughness: 0.28,
  });
  const matCoolant = new THREE.MeshStandardMaterial({
    color: '#0EA5E9',
    emissive: '#0284C7',
    emissiveIntensity: 0.22,
    metalness: 0.25,
    roughness: 0.22,
  });

  // Dedicated materials for outer shells that become X-Ray translucent
  const matShieldShell = registerXray(
    new THREE.MeshStandardMaterial({
      color: '#CBD5E1',
      metalness: 0.88,
      roughness: 0.26,
    }),
    0.16,
    0.14
  );
  const matShieldCut = new THREE.MeshStandardMaterial({
    color: '#94A3B8',
    metalness: 0.85,
    roughness: 0.32,
  });
  const matBarrelShell = registerXray(
    new THREE.MeshStandardMaterial({
      color: '#8893A4',
      metalness: 0.84,
      roughness: 0.3,
    }),
    0.16,
    0.16
  );
  const matCopperJacketShell = registerXray(
    new THREE.MeshStandardMaterial({
      color: '#C97B48',
      metalness: 0.88,
      roughness: 0.22,
    }),
    0.24,
    0.18
  );
  const matTargetSolid = registerXray(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      metalness: 0.08,
      roughness: 0.56,
    }),
    0.34,
    0.26
  );
  const matTargetCut = new THREE.MeshStandardMaterial({
    color: '#E7E3DC',
    metalness: 0.06,
    roughness: 0.58,
  });
  const matIsolatorShell = registerXray(
    new THREE.MeshStandardMaterial({
      color: '#F3F1EC',
      metalness: 0.04,
      roughness: 0.52,
    }),
    0.22,
    0.2
  );

  // Edge line materials
  const edgeMat = new THREE.LineBasicMaterial({
    color: '#1E202C',
    transparent: true,
    opacity: 0.48,
  });
  const edgeMatSoft = new THREE.LineBasicMaterial({
    color: '#334155',
    transparent: true,
    opacity: 0.3,
  });

  const addAlways = (mesh: THREE.Mesh, threshold = 24, mat = edgeMat) => {
    root.add(mesh);
    addCadEdges(mesh, edgeGroup, mat, threshold);
  };

  /** Helper to create matched Cutaway (270° + end-caps) and Solid/X-Ray (360°) revolved parts. */
  const addSectionedLathe = (
    profile: ReadonlyArray<readonly [number, number]>,
    solidMat: THREE.Material,
    cutCapMat: THREE.Material,
    options?: {
      segments?: number;
      threshold?: number;
      capThreshold?: number;
      vertexColorFn?: (geom: THREE.BufferGeometry) => void;
    }
  ) => {
    const segments = options?.segments ?? 84;
    const threshold = options?.threshold ?? 24;
    const capThreshold = options?.capThreshold ?? 18;
    const pts = toLathePoints(profile);

    // Cutaway 270° mesh + machined end-caps
    const cutGeom = new THREE.LatheGeometry(pts, segments, CUTAWAY_PHI_START, CUTAWAY_PHI_LENGTH);
    if (options?.vertexColorFn) options.vertexColorFn(cutGeom);
    const cutMesh = new THREE.Mesh(cutGeom, solidMat);
    cutawayGroup.add(cutMesh);
    addCadEdges(cutMesh, cutawayEdgeGroup, edgeMat, threshold);
    createSectionCaps(profile, cutCapMat, edgeMat, cutawayEdgeGroup, cutawayGroup, capThreshold);

    // Full 360° mesh (used for Solid and X-Ray modes)
    const fullGeom = new THREE.LatheGeometry(pts, Math.round(segments * 1.25));
    if (options?.vertexColorFn) options.vertexColorFn(fullGeom);
    const fullMesh = new THREE.Mesh(fullGeom, solidMat);
    solidGroup.add(fullMesh);
    addCadEdges(fullMesh, solidEdgeGroup, edgeMatSoft, threshold);
  };

  // =========================================================================
  // 1. MACHINED STAINLESS-STEEL CF MOUNTING FLANGE + COPPER GASKET + 12 BOLTS
  // =========================================================================
  const cfFlangeProfile: Array<[number, number]> = [
    [0.64, -0.66],
    [3.38, -0.66],
    [3.44, -0.6],
    [3.44, -0.26],
    [3.38, -0.2],
    [2.76, -0.2],
    [2.72, -0.16],
    [2.68, -0.02],
    [2.16, -0.02],
    [2.16, -0.2],
    [1.76, -0.2],
    [1.76, -0.46],
    [0.64, -0.46],
  ];
  const cfFlangeGeom = new THREE.LatheGeometry(toLathePoints(cfFlangeProfile), 96);
  const cfFlange = new THREE.Mesh(cfFlangeGeom, matSteelFlange);
  addAlways(cfFlange, 26);

  // Subtle underside machined relief step on CF flange
  const flangeBackRing = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.38, 0.08, 72), matSteelDark);
  flangeBackRing.position.y = -0.68;
  addAlways(flangeBackRing, 28);

  // Copper ConFlat knife-edge gasket ring seated cleanly at flange mating step
  const gasketProfile: Array<[number, number]> = [
    [2.5, -0.205],
    [2.84, -0.205],
    [2.87, -0.175],
    [2.87, -0.115],
    [2.84, -0.085],
    [2.5, -0.085],
    [2.48, -0.115],
    [2.48, -0.175],
  ];
  const cfGasket = new THREE.Mesh(new THREE.LatheGeometry(toLathePoints(gasketProfile), 84), matCopper);
  addAlways(cfGasket, 28);

  // 12 Socket-head cap screws (SHCS) with flat washers & dark recessed hex sockets
  const boltCircleR = 3.09;
  const washerGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.032, 24);
  const boltHeadGeo = new THREE.CylinderGeometry(0.165, 0.165, 0.165, 24);
  const hexSocketGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.045, 6);
  const underNutGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.11, 6);

  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI * 2) / 12;
    const bx = Math.cos(angle) * boltCircleR;
    const bz = Math.sin(angle) * boltCircleR;

    const washer = new THREE.Mesh(washerGeo, matSteelDark);
    washer.position.set(bx, -0.184, bz);
    addAlways(washer, 30, edgeMatSoft);

    const head = new THREE.Mesh(boltHeadGeo, matBoltSteel);
    head.position.set(bx, -0.088, bz);
    addAlways(head, 28);

    const socket = new THREE.Mesh(hexSocketGeo, matSocketDark);
    socket.position.set(bx, -0.014, bz);
    root.add(socket);

    // Matching underside through-bolt hex nut
    const nut = new THREE.Mesh(underNutGeo, matBoltSteel);
    nut.position.set(bx, -0.715, bz);
    addAlways(nut, 20);
  }

  // =========================================================================
  // 2. CENTRAL RF COAXIAL FEEDTHROUGH STEM + CORRUGATED ALUMINA INSULATOR
  // =========================================================================
  // Brazed stainless weld collar exiting underside of CF flange
  const rfWeldCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.56, 0.22, 48), matSteelDark);
  rfWeldCollar.position.y = -0.79;
  addAlways(rfWeldCollar, 26);

  // Corrugated white alumina (Al2O3) high-voltage RF ceramic insulator sleeve
  const ceramicFeedthroughProfile: Array<[number, number]> = [
    [0.26, -1.78],
    [0.42, -1.78],
    [0.46, -1.7],
    [0.54, -1.66],
    [0.54, -1.58],
    [0.44, -1.52],
    [0.44, -1.44],
    [0.54, -1.39],
    [0.54, -1.31],
    [0.44, -1.25],
    [0.44, -1.17],
    [0.54, -1.12],
    [0.54, -1.04],
    [0.45, -0.98],
    [0.48, -0.9],
    [0.26, -0.9],
  ];
  const ceramicSleeve = new THREE.Mesh(
    new THREE.LatheGeometry(toLathePoints(ceramicFeedthroughProfile), 64),
    matAlumina
  );
  addAlways(ceramicSleeve, 28, edgeMatSoft);

  // Lower PEEK dielectric bushing ring
  const peekBushing = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.08, 36), matPeek);
  peekBushing.position.y = -1.82;
  addAlways(peekBushing, 26);

  // Central OFHC copper RF coaxial power conductor rod & Type-N style coupler nut
  const rfStem = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.08, 36), matCopper);
  rfStem.position.y = -1.12;
  addAlways(rfStem, 28);

  const rfNut = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 6), matBoltSteel);
  rfNut.position.y = -1.97;
  addAlways(rfNut, 20);

  const rfTip = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.22, 28), matCopper);
  rfTip.position.y = -2.14;
  addAlways(rfTip, 26);

  // =========================================================================
  // 3. TWIN REAR CHILLED-WATER INLET / OUTLET MANIFOLD TUBES + FITTINGS
  // =========================================================================
  const waterPorts: Array<{ x: number; accentColor: string }> = [
    { x: -0.96, accentColor: '#2563EB' }, // Cold inlet (blue collar)
    { x: 0.96, accentColor: '#DC2626' },  // Return outlet (red collar)
  ];

  waterPorts.forEach(({ x, accentColor }) => {
    // Bulkhead hex compression fitting exiting bottom of flange
    const hexBody = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.24, 6), matBoltSteel);
    hexBody.position.set(x, -0.8, 0);
    addAlways(hexBody, 20);

    const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.25, 0.16, 28), matSteelDark);
    ferrule.position.set(x, -1.0, 0);
    addAlways(ferrule, 26);

    // Chilled-water copper/stainless manifold tube
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 1.06, 28), matCopper);
    tube.position.set(x, -1.56, 0);
    addAlways(tube, 28);

    // Flow polarity anodized collar ring
    const accentMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      metalness: 0.45,
      roughness: 0.3,
    });
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.12, 28), accentMat);
    collar.position.set(x, -1.32, 0);
    addAlways(collar, 26, edgeMatSoft);

    // Lower barbed / compression fitting end
    const endCap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.165, 0.18, 24), matBoltSteel);
    endCap.position.set(x, -2.08, 0);
    addAlways(endCap, 24);

    // Internal vertical copper riser connecting flange port up to backing block plenum (slightly rear of cut plane)
    const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.32, 20), matCopper);
    riser.position.set(x, 0.18, -0.1);
    solidGroup.add(riser);
    addCadEdges(riser, solidEdgeGroup, edgeMatSoft, 26);
  });

  // =========================================================================
  // 4. OUTER CATHODE SUPPORT BARREL + RF ISOLATOR SPACER (SECTIONED)
  // =========================================================================
  // Grounded stainless base skirt step meeting CF flange
  const baseBarrelProfile: Array<[number, number]> = [
    [1.76, -0.02],
    [2.16, -0.02],
    [2.16, 0.12],
    [1.76, 0.12],
  ];
  addSectionedLathe(baseBarrelProfile, matBarrelShell, matShieldCut, { segments: 72 });

  // Alumina RF isolation collar separating grounded body from RF-driven head
  const rfSpacerProfile: Array<[number, number]> = [
    [1.75, 0.12],
    [2.12, 0.12],
    [2.12, 0.24],
    [1.75, 0.24],
  ];
  addSectionedLathe(rfSpacerProfile, matIsolatorShell, matAlumina, { segments: 72 });

  // Upper RF cathode outer housing cup surrounding the magnet array
  const cathodeCupProfile: Array<[number, number]> = [
    [1.72, 0.24],
    [1.88, 0.24],
    [1.88, 0.84],
    [1.72, 0.84],
  ];
  addSectionedLathe(cathodeCupProfile, matBarrelShell, matShieldCut, { segments: 72 });

  // =========================================================================
  // 5. INTERNAL BALANCED NdFeB PERMANENT MAGNET ARRAY + SOFT-IRON YOKE
  // =========================================================================
  // Soft-iron magnetic yoke / keeper plate (sectioned to reveal central pole seat)
  const yokeProfile: Array<[number, number]> = [
    [0.002, 0.24],
    [1.68, 0.24],
    [1.68, 0.42],
    [1.22, 0.42],
    [1.22, 0.39],
    [0.52, 0.39],
    [0.52, 0.42],
    [0.002, 0.42],
  ];
  addSectionedLathe(yokeProfile, matIronYoke, matIronYoke, { segments: 72 });

  // Central cylindrical N-pole NdFeB permanent magnet (FULL 360° per CAD cutaway convention)
  const centerMagnet = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.39, 48), matMagnetBody);
  centerMagnet.position.y = 0.615;
  addAlways(centerMagnet, 28);

  // Red anodized metallic N-pole polarity band & top cap rim accent
  const northBand = new THREE.Mesh(new THREE.CylinderGeometry(0.472, 0.472, 0.13, 48), matNorthPole);
  northBand.position.y = 0.71;
  addAlways(northBand, 28, edgeMatSoft);

  const northTopCap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.455, 0.032, 48), matNorthPole);
  northTopCap.position.y = 0.822;
  addAlways(northTopCap, 28, edgeMatSoft);

  // Outer annular S-pole NdFeB ring magnet (sectioned 270° in Cutaway mode)
  const outerMagnetProfile: Array<[number, number]> = [
    [1.26, 0.42],
    [1.64, 0.42],
    [1.66, 0.44],
    [1.66, 0.82],
    [1.64, 0.84],
    [1.26, 0.84],
    [1.24, 0.82],
    [1.24, 0.44],
  ];
  addSectionedLathe(outerMagnetProfile, matMagnetBody, matMagnetBody, { segments: 72 });

  // Blue anodized metallic S-pole polarity band embedded cleanly on the outer ring magnet
  const southBandProfile: Array<[number, number]> = [
    [1.23, 0.64],
    [1.67, 0.64],
    [1.67, 0.78],
    [1.23, 0.78],
  ];
  addSectionedLathe(southBandProfile, matSouthPole, matSouthPole, { segments: 72, threshold: 30 });

  // Internal OFHC copper coolant baffle divider ring in the inter-pole gap
  const baffleProfile: Array<[number, number]> = [
    [0.64, 0.42],
    [0.72, 0.42],
    [0.72, 0.74],
    [0.64, 0.74],
  ];
  addSectionedLathe(baffleProfile, matCopper, matCopperCut, { segments: 64, threshold: 30 });

  // =========================================================================
  // 6. WATER-COOLED OFHC COPPER BACKING BLOCK + CHILLED-WATER PLENUM
  // =========================================================================
  const copperBackingProfile: Array<[number, number]> = [
    [0.002, 0.84],
    [1.86, 0.84],
    [1.89, 0.87],
    [1.89, 1.11],
    [1.85, 1.14],
    [1.79, 1.14],
    [1.79, 1.1],
    [0.002, 1.1],
  ];
  addSectionedLathe(copperBackingProfile, matCopperJacketShell, matCopperCut, { segments: 84 });

  // Subtle recessed target seat collar right around the target rim
  const copperSeatLipProfile: Array<[number, number]> = [
    [1.78, 1.1],
    [1.89, 1.1],
    [1.89, 1.2],
    [1.84, 1.2],
    [1.81, 1.17],
    [1.78, 1.17],
  ];
  addSectionedLathe(copperSeatLipProfile, matCopperJacketShell, matCopperCut, { segments: 84 });

  // Exposed chilled-water cooling channel indicators on BOTH cutaway cross-section planes!
  const addCoolingChannelCut = (r: number, y: number, w: number, h: number) => {
    const channelGeo = new THREE.PlaneGeometry(w, h);
    // +X half-plane (facing +Z)
    const chA = new THREE.Mesh(channelGeo, matCoolant);
    chA.position.set(r, y, 0.006);
    cutawayGroup.add(chA);
    // +Z half-plane (facing +X)
    const chB = new THREE.Mesh(channelGeo, matCoolant);
    chB.position.set(0.006, y, r);
    chB.rotation.y = Math.PI * 0.5;
    cutawayGroup.add(chB);
  };
  addCoolingChannelCut(0.42, 0.97, 0.28, 0.09);
  addCoolingChannelCut(0.92, 0.97, 0.42, 0.09);
  addCoolingChannelCut(1.46, 0.97, 0.3, 0.09);

  // Subtle internal annular coolant flow ribbon visible in X-Ray mode
  const coolantLoop = new THREE.Mesh(
    new THREE.TorusGeometry(0.92, 0.048, 14, 72),
    matCoolant
  );
  coolantLoop.rotation.x = Math.PI * 0.5;
  coolantLoop.position.y = 0.97;
  solidGroup.add(coolantLoop);

  // =========================================================================
  // 7. 2-INCH SINTERED CERAMIC SPUTTERING TARGET WITH SCULPTED RACETRACK
  // =========================================================================
  const targetProfile: Array<[number, number]> = [[0.002, 1.14], [1.78, 1.14]];
  const radialSteps = 44;
  for (let i = radialSteps; i >= 0; i--) {
    const r = (i / radialSteps) * 1.78;
    targetProfile.push([Math.max(r, 0.002), evaluateTargetTopY(r)]);
  }
  addSectionedLathe(targetProfile, matTargetSolid, matTargetCut, {
    segments: 96,
    threshold: 36,
    capThreshold: 20,
    vertexColorFn: applyTargetRacetrackColors,
  });

  // =========================================================================
  // 8. GROUNDED STAINLESS-STEEL DARK-SPACE ANODE SHIELD SKIRT (WITH BEVEL)
  // =========================================================================
  const shieldProfile: Array<[number, number]> = [
    [1.97, 0.0],
    [2.16, 0.0],
    [2.24, 0.06],
    [2.24, 1.38],
    [2.14, 1.54],
    [1.96, 1.58],
    [1.76, 1.56],
    [1.72, 1.51],
    [1.75, 1.46],
    [1.96, 1.46],
    [2.05, 1.36],
    [2.05, 0.08],
    [1.97, 0.08],
  ];
  addSectionedLathe(shieldProfile, matShieldShell, matShieldCut, {
    segments: 96,
    threshold: 25,
    capThreshold: 18,
  });

  // Subtle dark-space shield retention fasteners (on the intact 270° rim)
  const shieldScrewGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.075, 12);
  [Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].forEach((angle) => {
    const screw = new THREE.Mesh(shieldScrewGeo, matBoltSteel);
    screw.position.set(Math.cos(angle) * 2.26, 0.28, Math.sin(angle) * 2.26);
    screw.rotation.z = Math.PI * 0.5;
    screw.rotation.y = -angle;
    addAlways(screw, 26, edgeMatSoft);
  });

  // =========================================================================
  // 9. SUBTLE BALANCED MAGNETIC FLUX ARCS (N-POLE → TARGET → S-POLE)
  // =========================================================================
  const fluxMat = new THREE.MeshBasicMaterial({
    color: '#6D28D9',
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const fluxAngles = [0.22, Math.PI * 0.25, Math.PI * 0.5 - 0.22];
  fluxAngles.forEach((angle) => {
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const heights = [1.56, 1.74];
    heights.forEach((peakY, hIdx) => {
      const rStart = hIdx === 0 ? 0.34 : 0.22;
      const rEnd = hIdx === 0 ? 1.38 : 1.52;
      const curve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(cosA * rStart, 0.84, sinA * rStart),
        new THREE.Vector3(cosA * (rStart + 0.14), peakY, sinA * (rStart + 0.14)),
        new THREE.Vector3(cosA * (rEnd - 0.14), peakY, sinA * (rEnd - 0.14)),
        new THREE.Vector3(cosA * rEnd, 0.84, sinA * rEnd)
      );
      const tubeGeom = new THREE.TubeGeometry(curve, 32, 0.015, 8, false);
      const arc = new THREE.Mesh(tubeGeom, fluxMat);
      fieldLinesGroup.add(arc);
    });
  });

  // =========================================================================
  // 10. GLOWING TOROIDAL E×B CONFINED PLASMA RING (#7C3AED / #A78BFA)
  // =========================================================================
  const plasmaCoreMat = new THREE.MeshStandardMaterial({
    color: '#DDD6FE',
    emissive: '#7C3AED',
    emissiveIntensity: 1.55,
    metalness: 0.05,
    roughness: 0.18,
    transparent: true,
    opacity: 0.94,
  });
  const plasmaCoreMesh = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.095, 24, 96), plasmaCoreMat);
  plasmaCoreMesh.rotation.x = Math.PI * 0.5;
  plasmaCoreMesh.position.y = 1.66;
  root.add(plasmaCoreMesh);

  // Use NormalBlending so vivid plasma purple reads richly against the light #FAF9FC studio canvas
  const plasmaHaloMat = new THREE.MeshBasicMaterial({
    color: '#7C3AED',
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const plasmaHaloMesh = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.2, 24, 96), plasmaHaloMat);
  plasmaHaloMesh.rotation.x = Math.PI * 0.5;
  plasmaHaloMesh.position.y = 1.66;
  root.add(plasmaHaloMesh);

  const plasmaOuterHaloMat = new THREE.MeshBasicMaterial({
    color: '#A78BFA',
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
  });
  const plasmaOuterHaloMesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.88, 0.31, 20, 72),
    plasmaOuterHaloMat
  );
  plasmaOuterHaloMesh.rotation.x = Math.PI * 0.5;
  plasmaOuterHaloMesh.position.y = 1.66;
  root.add(plasmaOuterHaloMesh);

  // Subtle violet RF plasma glow illuminating the sculpted ceramic erosion racetrack
  const plasmaLight = new THREE.PointLight('#7C3AED', 1.65, 5.8, 1.7);
  plasmaLight.position.set(0, 1.9, 0);
  root.add(plasmaLight);

  return {
    root,
    edgeGroup,
    cutawayGroup,
    cutawayEdgeGroup,
    solidGroup,
    solidEdgeGroup,
    fieldLinesGroup,
    xrayMaterials,
    plasmaCoreMat,
    plasmaHaloMat,
    plasmaOuterHaloMat,
    plasmaCoreMesh,
    plasmaHaloMesh,
    plasmaOuterHaloMesh,
    plasmaLight,
  };
}

/** Applies Solid, Cutaway, or X-Ray visibility & material states cleanly without reallocating geometry. */
function applyCathodeViewMode(rig: CathodeRig, mode: ViewMode, showEdges: boolean) {
  const isCutaway = mode === 'cutaway';
  const isXray = mode === 'xray';

  rig.cutawayGroup.visible = isCutaway;
  rig.cutawayEdgeGroup.visible = isCutaway && showEdges;

  rig.solidGroup.visible = !isCutaway;
  rig.solidEdgeGroup.visible = !isCutaway && showEdges;

  rig.fieldLinesGroup.visible = isCutaway || isXray;

  for (const entry of rig.xrayMaterials) {
    const targetOpacity = isXray ? entry.xrayOpacity : entry.solidOpacity;
    const targetTransparent = isXray || entry.solidOpacity < 1;
    const targetRoughness = isXray ? entry.xrayRoughness : entry.solidRoughness;
    const targetDepthWrite = isXray ? entry.xrayDepthWrite : entry.solidDepthWrite;

    if (entry.material.transparent !== targetTransparent) {
      entry.material.transparent = targetTransparent;
      entry.material.needsUpdate = true;
    }
    entry.material.opacity = targetOpacity;
    entry.material.roughness = targetRoughness;
    entry.material.depthWrite = targetDepthWrite;
  }
}

export const CadModelViewer: React.FC<CadModelViewerProps> = ({
  modelUrl,
  title = '2-Inch Planar RF Magnetron Cathode',
  subtitle = 'Ongoing CAD Design · Balanced NdFeB magnet array, OFHC copper cooling block & E×B plasma ring',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('cutaway');
  const [showEdges, setShowEdges] = useState<boolean>(true);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [loadStatus, setLoadStatus] = useState<'procedural' | 'loading' | 'loaded' | 'error'>(
    modelUrl ? 'loading' : 'procedural'
  );
  const [loadMessage, setLoadMessage] = useState<string>('');
  const [webglError, setWebglError] = useState<string | null>(null);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const edgeGroupRef = useRef<THREE.Group | null>(null);
  const cathodeRigRef = useRef<CathodeRig | null>(null);
  const autoRotateRef = useRef(autoRotate);
  const showEdgesRef = useRef(showEdges);
  const viewModeRef = useRef<ViewMode>(viewMode);

  autoRotateRef.current = autoRotate;
  showEdgesRef.current = showEdges;
  viewModeRef.current = viewMode;

  const handleResetView = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(...DEFAULT_CAMERA_POS);
      controlsRef.current.target.set(...DEFAULT_TARGET);
      controlsRef.current.update();
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch (err) {
      setWebglError(err instanceof Error ? err.message : 'WebGL context could not be initialized.');
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FAF9FC');

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 200);
    camera.position.set(...DEFAULT_CAMERA_POS);
    cameraRef.current = camera;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.set(...DEFAULT_TARGET);
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.85;
    controls.minDistance = 4.2;
    controls.maxDistance = 24;
    controlsRef.current = controls;

    // Subtle CAD studio grid plane beneath the lower RF/coolant fittings
    const grid = new THREE.GridHelper(16, 16, '#DDD6FE', '#E5E3EC');
    grid.position.y = -2.28;
    scene.add(grid);

    // Multi-angle engineering studio lighting
    scene.add(new THREE.HemisphereLight('#FFFFFF', '#CBD5E1', 1.35));
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.65);
    keyLight.position.set(10, 14, 11);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#DDD6FE', 0.82);
    rimLight.position.set(-10, 7, -10);
    scene.add(rimLight);
    const bottomFill = new THREE.DirectionalLight('#E2E8F0', 0.55);
    bottomFill.position.set(6, -7, 8);
    scene.add(bottomFill);

    const assemblyHolder = new THREE.Group();
    scene.add(assemblyHolder);

    const edgeContainer = new THREE.Group();
    edgeContainer.visible = showEdgesRef.current;
    scene.add(edgeContainer);
    edgeGroupRef.current = edgeContainer;

    const mountProcedural = () => {
      const rig = buildProceduralMagnetronCathode();
      cathodeRigRef.current = rig;
      applyCathodeViewMode(rig, viewModeRef.current, showEdgesRef.current);
      assemblyHolder.add(rig.root);
      edgeContainer.add(rig.edgeGroup);
    };

    let dracoLoader: DRACOLoader | null = null;
    let disposed = false;

    if (!modelUrl) {
      setLoadStatus('procedural');
      mountProcedural();
    } else {
      setLoadStatus('loading');
      const loader = new GLTFLoader();
      dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
      loader.setDRACOLoader(dracoLoader);

      loader.load(
        modelUrl,
        (gltf) => {
          if (disposed) return;
          const loadedScene = gltf.scene;

          // Center and normalize scale to fit viewport cleanly
          const box = new THREE.Box3().setFromObject(loadedScene);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z, 0.001);
          const scale = 5.6 / maxDim;
          loadedScene.scale.setScalar(scale);
          loadedScene.position.sub(center.multiplyScalar(scale));
          loadedScene.position.y += 0.1;

          const edgeMat = new THREE.LineBasicMaterial({
            color: '#1E202C',
            transparent: true,
            opacity: 0.45,
          });
          loadedScene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              const m = child as THREE.Mesh;
              const eGeom = new THREE.EdgesGeometry(m.geometry, 25);
              const lines = new THREE.LineSegments(eGeom, edgeMat);
              m.add(lines);
              lines.userData.isCadEdge = true;
              lines.visible = showEdgesRef.current;
            }
          });

          assemblyHolder.add(loadedScene);
          setLoadStatus('loaded');
        },
        undefined,
        (err) => {
          if (disposed) return;
          setLoadStatus('error');
          setLoadMessage(err instanceof Error ? err.message : 'Could not load external .glb file.');
          mountProcedural();
        }
      );
    }

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 100);
        const h = Math.max(entry.contentRect.height, 100);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    const startTime = performance.now();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = (performance.now() - startTime) * 0.001;

      // Subtle breathing RF pulse on the toroidal E×B confined plasma ring
      const rig = cathodeRigRef.current;
      if (rig) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.0);
        const shimmer = 0.5 + 0.5 * Math.sin(t * 4.5 + 1.2);
        const hoverY = 1.66 + Math.sin(t * 1.5) * 0.022;
        const radialBreath = 1.0 + pulse * 0.016;

        rig.plasmaCoreMat.emissiveIntensity = 1.25 + pulse * 0.65 + shimmer * 0.14;
        rig.plasmaHaloMat.opacity = 0.22 + pulse * 0.13;
        rig.plasmaOuterHaloMat.opacity = 0.09 + pulse * 0.07;
        rig.plasmaLight.intensity = 1.25 + pulse * 0.95;

        rig.plasmaCoreMesh.position.y = hoverY;
        rig.plasmaHaloMesh.position.y = hoverY;
        rig.plasmaOuterHaloMesh.position.y = hoverY;

        rig.plasmaCoreMesh.scale.set(radialBreath, radialBreath, 1);
        rig.plasmaHaloMesh.scale.set(radialBreath, radialBreath, 1.0 + pulse * 0.08);
        rig.plasmaOuterHaloMesh.scale.set(1.0 + pulse * 0.028, 1.0 + pulse * 0.028, 1.0 + pulse * 0.12);
      }

      controls.autoRotate = autoRotateRef.current;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      dracoLoader?.dispose();
      cathodeRigRef.current = null;

      // Deduplicated disposal of all Three.js geometries and materials (prevents double-free/leaks)
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();

      scene.traverse((obj) => {
        const meshOrLine = obj as THREE.Mesh | THREE.LineSegments;
        if (meshOrLine.geometry) geometries.add(meshOrLine.geometry);
        const mat = meshOrLine.material;
        if (mat) {
          if (Array.isArray(mat)) mat.forEach((m) => materials.add(m));
          else materials.add(mat);
        }
      });

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [modelUrl]);

  useEffect(() => {
    if (edgeGroupRef.current) {
      edgeGroupRef.current.visible = showEdges;
    }
    edgeGroupRef.current?.parent?.traverse((obj) => {
      if (obj.userData?.isCadEdge) {
        obj.visible = showEdges;
      }
    });
    if (cathodeRigRef.current) {
      applyCathodeViewMode(cathodeRigRef.current, viewMode, showEdges);
    }
  }, [showEdges, viewMode]);

  const showProceduralControls = loadStatus !== 'loaded';

  return (
    <div className={`rounded-lg border border-[#E5E3EC] bg-white overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E5E3EC] bg-[#FAF9FC]">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6D28D9]">
              Interactive 3D CAD Viewer
            </span>
            <span className="text-[#D1CFE0]">·</span>
            <span className="font-mono text-[11px] text-[#6B687A]">
              {loadStatus === 'loaded' ? 'GLB Asset Loaded' : 'Ongoing CAD Design'}
            </span>
          </div>
          <h4 className="font-serif text-base font-semibold text-[#111118] leading-tight mt-0.5">
            {title}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {showProceduralControls && (
            <div
              role="group"
              aria-label="Assembly section view mode"
              className="inline-flex items-center rounded border border-[#E5E3EC] bg-white p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('cutaway')}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-[3px] text-[11px] font-medium transition-colors ${
                  viewMode === 'cutaway'
                    ? 'bg-[#F5F3FF] text-[#5B21B6]'
                    : 'text-[#475569] hover:text-[#111118]'
                }`}
              >
                <Layers className="w-3 h-3" />
                Cutaway
              </button>
              <button
                type="button"
                onClick={() => setViewMode('xray')}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-[3px] text-[11px] font-medium transition-colors ${
                  viewMode === 'xray'
                    ? 'bg-[#F5F3FF] text-[#5B21B6]'
                    : 'text-[#475569] hover:text-[#111118]'
                }`}
              >
                <Eye className="w-3 h-3" />
                X-Ray
              </button>
              <button
                type="button"
                onClick={() => setViewMode('solid')}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-[3px] text-[11px] font-medium transition-colors ${
                  viewMode === 'solid'
                    ? 'bg-[#F5F3FF] text-[#5B21B6]'
                    : 'text-[#475569] hover:text-[#111118]'
                }`}
              >
                <Shield className="w-3 h-3" />
                Solid
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowEdges((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-[11px] font-medium transition-colors ${
              showEdges
                ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#5B21B6]'
                : 'bg-white border-[#E5E3EC] text-[#475569] hover:border-[#CBD5E1]'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            Edges: {showEdges ? 'On' : 'Off'}
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#E5E3EC] bg-white text-[11px] font-medium text-[#373545] hover:border-[#6D28D9] transition-colors"
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {autoRotate ? 'Pause' : 'Rotate'}
          </button>
          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#E5E3EC] bg-white text-[11px] font-medium text-[#373545] hover:border-[#6D28D9] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative h-[360px] sm:h-[400px] w-full bg-[#FAF9FC]">
        {webglError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <p className="font-serif text-base font-semibold text-[#111118]">3D WebGL View Unavailable</p>
            <p className="text-xs text-[#6B687A] mt-1 max-w-md">
              WebGL context could not be initialized ({webglError}).
            </p>
          </div>
        ) : (
          <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        )}

        {loadStatus === 'loading' && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#FAF9FC]/80">
            <span className="font-mono text-xs text-[#5B21B6]">Loading GLB assembly…</span>
          </div>
        )}

        <div className="pointer-events-none absolute top-3 right-3 rounded border border-[#E5E3EC] bg-white/85 backdrop-blur-sm px-2 py-1 text-[10px] font-mono text-[#6B687A]">
          Drag to orbit · Scroll to zoom
        </div>

        {showProceduralControls && (
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-[#E5E3EC] bg-white/90 backdrop-blur-sm px-2.5 py-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-mono text-[#475569]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
              N-pole
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
              S-pole
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#C97B48]" />
              OFHC Cu
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#0EA5E9]" />
              Coolant
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
              E×B Plasma
            </span>
          </div>
        )}
      </div>

      {/* Caption footer */}
      <div className="px-4 py-2.5 border-t border-[#E5E3EC] bg-[#FAF9FC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
        <span>{subtitle}</span>
        {loadStatus === 'error' ? (
          <span className="font-mono text-[11px] text-amber-700">
            Fallback active ({loadMessage})
          </span>
        ) : (
          <span className="font-mono text-[10px] text-[#6B687A]">
            Ongoing CAD Design · GLB-ready (public/models/)
          </span>
        )}
      </div>
    </div>
  );
};
