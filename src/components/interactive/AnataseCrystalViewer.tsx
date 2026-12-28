import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCcw, Pause, Play, Box, Layers } from 'lucide-react';

export type AnataseDefectMode = 'pristine' | 'ta-donor' | 'vo-vacancy' | 'oi-interstitial';

interface DefectSpec {
  id: AnataseDefectMode;
  label: string;
  shortLabel: string;
  formula: string;
  regime: string;
  description: string;
  accentHex: string;
  badgeBg: string;
  badgeText: string;
}

const DEFECT_MODES: DefectSpec[] = [
  {
    id: 'pristine',
    label: 'Pristine Anatase TiO₂',
    shortLabel: 'Pristine',
    formula: 'TiO₂  (I4₁/amd, a = 3.785 Å, c = 9.514 Å)',
    regime: 'Intrinsic Band Insulator (Eg ≈ 3.2 eV)',
    description:
      'Tetragonal body-centered network of edge-sharing distorted TiO₆ octahedra (4 equatorial bonds ≈ 1.934 Å, 2 apical bonds ≈ 1.980 Å).',
    accentHex: '#0F766E',
    badgeBg: 'bg-teal-50 border-teal-200',
    badgeText: 'text-teal-800',
  },
  {
    id: 'ta-donor',
    label: 'Ta_Ti• Substitutional Donor',
    shortLabel: 'Ta_Ti• Donor',
    formula: 'Ta₂O₅  →(TiO₂)  2 Ta_Ti• + 4 O_O× + ½ O₂(g) + 2 e′',
    regime: 'Optimal Activation · f(O₂) ≈ 0.20%',
    description:
      'Pentavalent Ta⁵⁺ substitutes at a Ti⁴⁺ 4a octahedral site, donating one shallow conduction-band electron (Ti 3d) without destabilizing the anatase framework.',
    accentHex: '#6D28D9',
    badgeBg: 'bg-violet-50 border-violet-200',
    badgeText: 'text-violet-800',
  },
  {
    id: 'vo-vacancy',
    label: 'V_O•• Oxygen Vacancy',
    shortLabel: 'V_O•• Vacancy',
    formula: 'O_O×  ⇌  ½ O₂(g) + V_O•• + 2 e′',
    regime: 'Reducing Atmosphere · f(O₂) < 0.20%',
    description:
      'Low oxygen partial pressure creates doubly ionized oxygen vacancies on the 8e sublattice, supplying extra carriers alongside competing rutile phase impurity risk.',
    accentHex: '#B45309',
    badgeBg: 'bg-amber-50 border-amber-200',
    badgeText: 'text-amber-800',
  },
  {
    id: 'oi-interstitial',
    label: 'O_i″ Oxygen Interstitial',
    shortLabel: 'O_i″ Interstitial',
    formula: '½ O₂(g) + 2 e′  ⇌  O_i″',
    regime: 'Over-Oxidized · f(O₂) > 0.20%',
    description:
      'Excess oxygen occupies open interstitial channels adjacent to Ta⁵⁺ donors, forming compensating defect complexes that trap free electrons and spike resistivity.',
    accentHex: '#9333EA',
    badgeBg: 'bg-purple-50 border-purple-200',
    badgeText: 'text-purple-800',
  },
];

// Tetragonal Anatase TiO2 lattice parameters (Angstroms)
const A = 3.785;
const C = 9.514;
const U_O = 0.2081; // I41/amd (No. 141, origin choice 1) Wyckoff 8e z-coordinate

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface AtomNode {
  pos: Vec3; // in Three.js world space (crystallographic c -> +Y)
  kind: 'Ti' | 'O';
  frac: [number, number, number];
}

function buildAnataseSupercell(): {
  tiAtoms: AtomNode[];
  oAtoms: AtomNode[];
  highlightTiIdx: number;
  highlightNeighbors: number[];
  vacancyOIdx: number;
  interstitialPos: Vec3;
  center: Vec3;
} {
  // 2x2x1 supercell centered around origin
  const nx = 2;
  const ny = 2;
  const nz = 1;

  // Fractional basis in origin choice 1 of I41/amd (No. 141)
  const tiBasis: [number, number, number][] = [
    [0, 0, 0],
    [0, 0.5, 0.25],
    [0.5, 0.5, 0.5],
    [0.5, 0, 0.75],
  ];

  const oBasis: [number, number, number][] = [
    [0, 0, U_O],
    [0, 0, 1 - U_O],
    [0, 0.5, 0.25 + U_O],
    [0, 0.5, 0.25 - U_O],
    [0.5, 0.5, 0.5 + U_O],
    [0.5, 0.5, 0.5 - U_O],
    [0.5, 0, 0.75 + U_O],
    [0.5, 0, 0.75 - U_O],
  ];

  const centerFracX = nx * 0.5;
  const centerFracY = ny * 0.5;
  const centerFracZ = nz * 0.5;

  const toWorld = (fx: number, fy: number, fz: number): Vec3 => ({
    x: (fx - centerFracX) * A,
    y: (fz - centerFracZ) * C,
    z: (fy - centerFracY) * A,
  });

  const tiAtoms: AtomNode[] = [];
  const oAtoms: AtomNode[] = [];

  // Include boundary-wrapped oxygens so interior octahedra are complete
  for (let ix = 0; ix < nx; ix++) {
    for (let iy = 0; iy < ny; iy++) {
      for (let iz = 0; iz < nz; iz++) {
        for (const [bx, by, bz] of tiBasis) {
          const fx = ix + bx;
          const fy = iy + by;
          const fz = iz + bz;
          tiAtoms.push({ pos: toWorld(fx, fy, fz), kind: 'Ti', frac: [fx, fy, fz] });
        }
      }
    }
  }

  for (let ix = -1; ix <= nx; ix++) {
    for (let iy = -1; iy <= ny; iy++) {
      for (let iz = -1; iz <= nz; iz++) {
        for (const [bx, by, bz] of oBasis) {
          const fx = ix + bx;
          const fy = iy + by;
          const fz = iz + bz;
          // Keep O within a clean slightly padded envelope around the 2x2x1 supercell
          if (fx >= -0.05 && fx <= nx + 0.05 && fy >= -0.05 && fy <= ny + 0.05 && fz >= -0.1 && fz <= nz + 0.1) {
            // Avoid duplicates
            const exists = oAtoms.some(
              (o) =>
                Math.abs(o.frac[0] - fx) < 0.02 &&
                Math.abs(o.frac[1] - fy) < 0.02 &&
                Math.abs(o.frac[2] - fz) < 0.02
            );
            if (!exists) {
              oAtoms.push({ pos: toWorld(fx, fy, fz), kind: 'O', frac: [fx, fy, fz] });
            }
          }
        }
      }
    }
  }

  // Pick the most central Ti site as the highlight / Ta_Ti• substitution site
  let highlightTiIdx = 0;
  let bestDist = Infinity;
  tiAtoms.forEach((ti, idx) => {
    // Prefer a Ti that sits inside the bulk (complete 6-coord octahedron)
    const dCenter = Math.hypot(ti.pos.x, ti.pos.y * 0.65, ti.pos.z);
    if (dCenter < bestDist) {
      bestDist = dCenter;
      highlightTiIdx = idx;
    }
  });

  // Find its 6 nearest O neighbors (Ti-O ~ 1.93 - 1.98 A)
  const hTi = tiAtoms[highlightTiIdx];
  const oDistances = oAtoms
    .map((o, idx) => ({
      idx,
      d: Math.hypot(o.pos.x - hTi.pos.x, o.pos.y - hTi.pos.y, o.pos.z - hTi.pos.z),
    }))
    .filter((item) => item.d < 2.25)
    .sort((a, b) => a.d - b.d);

  const highlightNeighbors = oDistances.slice(0, 6).map((item) => item.idx);

  // Pick an equatorial oxygen facing toward the front-right for clear visibility of V_O••
  let vacancyOIdx = highlightNeighbors[0] ?? 0;
  let bestVacScore = -Infinity;
  for (const idx of highlightNeighbors) {
    const o = oAtoms[idx];
    const dy = Math.abs(o.pos.y - hTi.pos.y);
    const isEquatorial = dy < 1.0 ? 1 : 0;
    const score = isEquatorial * 10 + o.pos.x + o.pos.z;
    if (score > bestVacScore) {
      bestVacScore = score;
      vacancyOIdx = idx;
    }
  }

  // Interstitial site positioned inside the open channel near the highlighted TiO6 octahedron
  const interstitialPos: Vec3 = {
    x: hTi.pos.x + A * 0.48,
    y: hTi.pos.y + C * 0.08,
    z: hTi.pos.z + A * 0.45,
  };

  return {
    tiAtoms,
    oAtoms,
    highlightTiIdx,
    highlightNeighbors,
    vacancyOIdx,
    interstitialPos,
    center: { x: 0, y: 0, z: 0 },
  };
}

function createCylinderBetween(
  a: THREE.Vector3,
  b: THREE.Vector3,
  radius: number,
  material: THREE.Material
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geom = new THREE.CylinderGeometry(radius, radius, len, 10);
  const mesh = new THREE.Mesh(geom, material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

export interface AnataseCrystalViewerProps {
  className?: string;
}

export const AnataseCrystalViewer: React.FC<AnataseCrystalViewerProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [defectMode, setDefectMode] = useState<AnataseDefectMode>('ta-donor');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [showUnitCell, setShowUnitCell] = useState<boolean>(true);
  const [showOctahedron, setShowOctahedron] = useState<boolean>(true);
  const [webglError, setWebglError] = useState<string | null>(null);

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const autoRotateRef = useRef(autoRotate);
  const defectGroupRef = useRef<THREE.Group | null>(null);
  const unitCellRef = useRef<THREE.LineSegments | null>(null);
  const supercellDataRef = useRef<ReturnType<typeof buildAnataseSupercell> | null>(null);
  const baseMeshesRef = useRef<{
    highlightTiMesh: THREE.Mesh | null;
    vacancyOMesh: THREE.Mesh | null;
    highlightBondMeshes: THREE.Mesh[];
  }>({ highlightTiMesh: null, vacancyOMesh: null, highlightBondMeshes: [] });

  autoRotateRef.current = autoRotate;
  const activeSpec = DEFECT_MODES.find((m) => m.id === defectMode) ?? DEFECT_MODES[0];

  const handleResetView = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(11.8, 7.6, 13.5);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  // Initialize Three.js scene once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch (err) {
      setWebglError(err instanceof Error ? err.message : 'WebGL context could not be initialized.');
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FAF9FC');

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 200);
    camera.position.set(11.8, 7.6, 13.5);
    cameraRef.current = camera;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.1;
    controls.minDistance = 5.5;
    controls.maxDistance = 30;
    controlsRef.current = controls;

    // Studio scientific lighting
    const hemi = new THREE.HemisphereLight('#FFFFFF', '#E5E3EC', 1.15);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFFFFF', 1.35);
    key.position.set(12, 16, 14);
    scene.add(key);

    const rim = new THREE.DirectionalLight('#DDD6FE', 0.65);
    rim.position.set(-14, -6, -10);
    scene.add(rim);

    // Build crystal geometry
    const data = buildAnataseSupercell();
    supercellDataRef.current = data;

    const latticeGroup = new THREE.Group();
    scene.add(latticeGroup);

    const tiGeom = new THREE.SphereGeometry(0.42, 24, 24);
    const oGeom = new THREE.SphereGeometry(0.28, 20, 20);

    const tiMat = new THREE.MeshStandardMaterial({
      color: '#64748B',
      metalness: 0.45,
      roughness: 0.28,
    });
    const oMat = new THREE.MeshStandardMaterial({
      color: '#BE123C',
      metalness: 0.1,
      roughness: 0.32,
    });
    const bondMat = new THREE.MeshStandardMaterial({
      color: '#94A3B8',
      metalness: 0.2,
      roughness: 0.45,
      transparent: true,
      opacity: 0.72,
    });

    const highlightTiSet = data.highlightTiIdx;
    const highlightOIdxSet = new Set(data.highlightNeighbors);

    const tiMeshes: THREE.Mesh[] = [];
    data.tiAtoms.forEach((ti, idx) => {
      const mat = idx === highlightTiSet ? tiMat.clone() : tiMat;
      const mesh = new THREE.Mesh(tiGeom, mat);
      mesh.position.set(ti.pos.x, ti.pos.y, ti.pos.z);
      latticeGroup.add(mesh);
      tiMeshes.push(mesh);
      if (idx === highlightTiSet) {
        baseMeshesRef.current.highlightTiMesh = mesh;
      }
    });

    const oMeshes: THREE.Mesh[] = [];
    data.oAtoms.forEach((o, idx) => {
      const mat = idx === data.vacancyOIdx ? oMat.clone() : oMat;
      const mesh = new THREE.Mesh(oGeom, mat);
      mesh.position.set(o.pos.x, o.pos.y, o.pos.z);
      latticeGroup.add(mesh);
      oMeshes.push(mesh);
      if (idx === data.vacancyOIdx) {
        baseMeshesRef.current.vacancyOMesh = mesh;
      }
    });

    // Draw Ti-O bonds (< 2.25 A)
    const highlightBonds: THREE.Mesh[] = [];
    data.tiAtoms.forEach((ti, tIdx) => {
      const tv = new THREE.Vector3(ti.pos.x, ti.pos.y, ti.pos.z);
      data.oAtoms.forEach((o, oIdx) => {
        const ov = new THREE.Vector3(o.pos.x, o.pos.y, o.pos.z);
        const dist = tv.distanceTo(ov);
        if (dist < 2.25) {
          const isHighlight = tIdx === highlightTiSet && highlightOIdxSet.has(oIdx);
          const bMat = isHighlight ? bondMat.clone() : bondMat;
          const bMesh = createCylinderBetween(tv, ov, isHighlight ? 0.085 : 0.055, bMat);
          bMesh.userData = { oIdx, isHighlight };
          latticeGroup.add(bMesh);
          if (isHighlight) highlightBonds.push(bMesh);
        }
      });
    });
    baseMeshesRef.current.highlightBondMeshes = highlightBonds;

    // Single conventional unit cell wireframe (1x1x1 shifted to front-left-bottom corner)
    const ucGeom = new THREE.BoxGeometry(A, C, A);
    const edges = new THREE.EdgesGeometry(ucGeom);
    ucGeom.dispose();
    const ucMat = new THREE.LineBasicMaterial({ color: '#475569', transparent: true, opacity: 0.55 });
    const ucLines = new THREE.LineSegments(edges, ucMat);
    ucLines.position.set(-A * 0.5, 0, -A * 0.5);
    scene.add(ucLines);
    unitCellRef.current = ucLines;

    // Subtle c-axis reference arrow
    const axisGroup = new THREE.Group();
    const axisOrigin = new THREE.Vector3(-A * 1.15, -C * 0.5, -A * 1.15);
    axisGroup.add(new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), axisOrigin, 1.8, 0x334155, 0.35, 0.2));
    axisGroup.add(new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), axisOrigin, 2.4, 0x6d28d9, 0.38, 0.22));
    axisGroup.add(new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), axisOrigin, 1.8, 0x0f766e, 0.35, 0.2));
    scene.add(axisGroup);

    // Dynamic defect overlay group
    const defectGroup = new THREE.Group();
    scene.add(defectGroup);
    defectGroupRef.current = defectGroup;

    // ResizeObserver for crisp responsiveness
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

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.autoRotate = autoRotateRef.current;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (mat) {
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  // Update defect overlay & wireframe visibility whenever controls change
  useEffect(() => {
    if (unitCellRef.current) {
      unitCellRef.current.visible = showUnitCell;
    }

    const defectGroup = defectGroupRef.current;
    const data = supercellDataRef.current;
    const { highlightTiMesh, vacancyOMesh, highlightBondMeshes } = baseMeshesRef.current;
    if (!defectGroup || !data || !highlightTiMesh || !vacancyOMesh) return;

    // Dispose previous overlay items
    while (defectGroup.children.length > 0) {
      const child = defectGroup.children[0];
      defectGroup.remove(child);
      if ((child as THREE.Mesh).geometry) (child as THREE.Mesh).geometry.dispose();
      const mat = (child as THREE.Mesh).material;
      if (mat) {
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat.dispose();
      }
    }

    // Reset highlighted Ti & vacancy O styles
    const tiMat = highlightTiMesh.material as THREE.MeshStandardMaterial;
    const oMat = vacancyOMesh.material as THREE.MeshStandardMaterial;
    highlightTiMesh.scale.set(1, 1, 1);
    tiMat.emissive.set('#000000');
    tiMat.emissiveIntensity = 0;
    vacancyOMesh.visible = true;
    oMat.color.set('#BE123C');
    oMat.opacity = 1;
    oMat.transparent = false;

    const polyColor =
      defectMode === 'ta-donor'
        ? '#7C3AED'
        : defectMode === 'vo-vacancy'
        ? '#D97706'
        : defectMode === 'oi-interstitial'
        ? '#9333EA'
        : '#0F766E';

    if (defectMode === 'pristine') {
      tiMat.color.set('#0F766E');
    } else if (defectMode === 'ta-donor') {
      tiMat.color.set('#7C3AED');
      tiMat.emissive.set('#6D28D9');
      tiMat.emissiveIntensity = 0.28;
      highlightTiMesh.scale.set(1.26, 1.26, 1.26);

      // Subtle glowing donor shell halo
      const haloGeom = new THREE.SphereGeometry(0.68, 24, 24);
      const haloMat = new THREE.MeshBasicMaterial({
        color: '#A78BFA',
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(haloGeom, haloMat);
      halo.position.copy(highlightTiMesh.position);
      defectGroup.add(halo);
    } else if (defectMode === 'vo-vacancy') {
      tiMat.color.set('#475569');
      vacancyOMesh.visible = false;

      // Dashed / wireframe vacancy halo at missing O site
      const vGeom = new THREE.SphereGeometry(0.38, 16, 16);
      const vEdges = new THREE.EdgesGeometry(vGeom, 12);
      vGeom.dispose();
      const vLineMat = new THREE.LineBasicMaterial({ color: '#D97706', transparent: true, opacity: 0.95 });
      const vWire = new THREE.LineSegments(vEdges, vLineMat);
      vWire.position.copy(vacancyOMesh.position);
      defectGroup.add(vWire);

      const coreGeom = new THREE.SphereGeometry(0.16, 16, 16);
      const coreMat = new THREE.MeshBasicMaterial({
        color: '#F59E0B',
        transparent: true,
        opacity: 0.35,
      });
      const core = new THREE.Mesh(coreGeom, coreMat);
      core.position.copy(vacancyOMesh.position);
      defectGroup.add(core);
    } else if (defectMode === 'oi-interstitial') {
      // Show Ta donor paired with compensating interstitial O_i''
      tiMat.color.set('#7C3AED');
      tiMat.emissive.set('#6D28D9');
      tiMat.emissiveIntensity = 0.22;
      highlightTiMesh.scale.set(1.2, 1.2, 1.2);

      const oiVec = new THREE.Vector3(
        data.interstitialPos.x,
        data.interstitialPos.y,
        data.interstitialPos.z
      );
      const oiGeom = new THREE.SphereGeometry(0.36, 24, 24);
      const oiMat = new THREE.MeshStandardMaterial({
        color: '#D97706',
        emissive: '#B45309',
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.15,
      });
      const oiMesh = new THREE.Mesh(oiGeom, oiMat);
      oiMesh.position.copy(oiVec);
      defectGroup.add(oiMesh);

      const ringGeom = new THREE.RingGeometry(0.46, 0.54, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#9333EA',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);
      ring.position.copy(oiVec);
      ring.lookAt(highlightTiMesh.position);
      defectGroup.add(ring);

      // Dashed compensation link line between Ta_Ti• and O_i''
      const lineGeom = new THREE.BufferGeometry().setFromPoints([highlightTiMesh.position, oiVec]);
      const lineMat = new THREE.LineDashedMaterial({
        color: '#9333EA',
        dashSize: 0.18,
        gapSize: 0.12,
      });
      const dashLine = new THREE.Line(lineGeom, lineMat);
      dashLine.computeLineDistances();
      defectGroup.add(dashLine);
    }

    // Update highlight bonds
    highlightBondMeshes.forEach((bMesh) => {
      const bMat = bMesh.material as THREE.MeshStandardMaterial;
      const isVacBond = bMesh.userData.oIdx === data.vacancyOIdx && defectMode === 'vo-vacancy';
      if (isVacBond) {
        bMat.color.set('#D97706');
        bMat.opacity = 0.22;
      } else {
        bMat.color.set(polyColor);
        bMat.opacity = 0.85;
      }
    });

    // Translucent coordination octahedron around the highlighted site
    if (showOctahedron && data.highlightNeighbors.length === 6) {
      const verts = data.highlightNeighbors.map((idx) => {
        const p = data.oAtoms[idx].pos;
        return new THREE.Vector3(p.x, p.y, p.z);
      });
      const center = highlightTiMesh.position.clone();

      // Partition into 3 opposing pairs (antipodal vertices) to build the exact 8 faces
      const used = new Set<number>();
      const pairs: [number, number][] = [];
      for (let i = 0; i < 6; i++) {
        if (used.has(i)) continue;
        let opp = -1;
        let minDot = Infinity;
        const vi = verts[i].clone().sub(center).normalize();
        for (let j = i + 1; j < 6; j++) {
          if (used.has(j)) continue;
          const vj = verts[j].clone().sub(center).normalize();
          const dot = vi.dot(vj);
          if (dot < minDot) {
            minDot = dot;
            opp = j;
          }
        }
        if (opp !== -1) {
          used.add(i);
          used.add(opp);
          pairs.push([i, opp]);
        }
      }

      if (pairs.length === 3) {
        const positions: number[] = [];
        for (const a of pairs[0]) {
          for (const b of pairs[1]) {
            for (const c of pairs[2]) {
              positions.push(
                verts[a].x, verts[a].y, verts[a].z,
                verts[b].x, verts[b].y, verts[b].z,
                verts[c].x, verts[c].y, verts[c].z
              );
            }
          }
        }
        const octGeom = new THREE.BufferGeometry();
        octGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        octGeom.computeVertexNormals();

        const octMat = new THREE.MeshPhysicalMaterial({
          color: polyColor,
          transparent: true,
          opacity: defectMode === 'pristine' ? 0.14 : 0.2,
          side: THREE.DoubleSide,
          roughness: 0.3,
          depthWrite: false,
        });
        const octMesh = new THREE.Mesh(octGeom, octMat);
        defectGroup.add(octMesh);

        const octEdges = new THREE.EdgesGeometry(octGeom, 1);
        const octLineMat = new THREE.LineBasicMaterial({
          color: polyColor,
          transparent: true,
          opacity: 0.6,
        });
        defectGroup.add(new THREE.LineSegments(octEdges, octLineMat));
      }
    }
  }, [defectMode, showUnitCell, showOctahedron]);

  return (
    <div className={`rounded-lg border border-[#E5E3EC] bg-white overflow-hidden ${className}`}>
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E5E3EC] bg-[#FAF9FC]">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6D28D9]">
              Interactive 3D Crystal
            </span>
            <span className="text-[#D1CFE0]">·</span>
            <span className="font-mono text-[11px] text-[#6B687A] tabular-nums">
              2×2×1 Supercell · I4₁/amd
            </span>
          </div>
          <h4 className="font-serif text-base font-semibold text-[#111118] leading-tight mt-0.5">
            Anatase TiO₂ Defect Chemistry &amp; Kröger–Vink Explorer
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowOctahedron((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-[11px] font-medium transition-colors ${
              showOctahedron
                ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#5B21B6]'
                : 'bg-white border-[#E5E3EC] text-[#475569] hover:border-[#CBD5E1]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Octahedron
          </button>
          <button
            type="button"
            onClick={() => setShowUnitCell((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-[11px] font-medium transition-colors ${
              showUnitCell
                ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#5B21B6]'
                : 'bg-white border-[#E5E3EC] text-[#475569] hover:border-[#CBD5E1]'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            Unit Cell
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#E5E3EC] bg-white text-[11px] font-medium text-[#373545] hover:border-[#6D28D9] transition-colors"
            title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {autoRotate ? 'Pause' : 'Rotate'}
          </button>
          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#E5E3EC] bg-white text-[11px] font-medium text-[#373545] hover:border-[#6D28D9] transition-colors"
            title="Reset camera view"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Defect Mode Tabs */}
      <div className="flex flex-wrap gap-1.5 px-4 py-2.5 border-b border-[#E5E3EC] bg-white">
        {DEFECT_MODES.map((mode) => {
          const active = defectMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => setDefectMode(mode.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                active
                  ? 'bg-[#6D28D9] border-[#6D28D9] text-white shadow-sm'
                  : 'bg-[#FAF9FC] border-[#E5E3EC] text-[#373545] hover:border-[#C4B5FD] hover:text-[#5B21B6]'
              }`}
            >
              {mode.id === 'pristine' && 'Pristine'}
              {mode.id === 'ta-donor' && (
                <>Ta<sub>Ti</sub><sup>•</sup> Donor</>
              )}
              {mode.id === 'vo-vacancy' && (
                <>V<sub>O</sub><sup>••</sup> Vacancy</>
              )}
              {mode.id === 'oi-interstitial' && (
                <>O<sub>i</sub><sup>″</sup> Interstitial</>
              )}
            </button>
          );
        })}
      </div>

      {/* 3D Canvas */}
      <div className="relative h-[360px] sm:h-[400px] w-full bg-[#FAF9FC]">
        {webglError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <p className="font-serif text-base font-semibold text-[#111118]">3D WebGL View Unavailable</p>
            <p className="text-xs text-[#6B687A] mt-1 max-w-md">
              Your browser environment did not allow WebGL context creation ({webglError}). You can still inspect the Kröger–Vink defect reactions below.
            </p>
          </div>
        ) : (
          <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        )}

        {/* Compact legend overlay */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-3 rounded-md border border-[#E5E3EC] bg-white/90 backdrop-blur-sm px-2.5 py-1.5 text-[11px] font-mono text-[#373545]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#64748B]" /> Ti⁴⁺
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#BE123C]" /> O²⁻
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" /> Ta⁵⁺
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-dashed border-[#D97706] bg-amber-200/60" /> V<sub>O</sub><sup>••</sup> / O<sub>i</sub><sup>″</sup>
          </span>
        </div>

        <div className="pointer-events-none absolute top-3 right-3 rounded border border-[#E5E3EC] bg-white/85 backdrop-blur-sm px-2 py-1 text-[10px] font-mono text-[#6B687A]">
          Drag to orbit · Scroll to zoom
        </div>
      </div>

      {/* Live Kröger–Vink Readout Footer */}
      <div className="px-4 py-3 border-t border-[#E5E3EC] bg-[#FAF9FC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono font-semibold ${activeSpec.badgeBg} ${activeSpec.badgeText}`}>
              {activeSpec.regime}
            </span>
            <code className="font-mono text-xs font-semibold text-[#111118] tracking-tight">
              {defectMode === 'pristine' && (
                <>TiO<sub>2</sub> &nbsp;(I4<sub>1</sub>/amd, a = 3.785 Å, c = 9.514 Å)</>
              )}
              {defectMode === 'ta-donor' && (
                <>
                  Ta<sub>2</sub>O<sub>5</sub> &nbsp;→<sub>(TiO<sub>2</sub>)</sub>&nbsp; 2 Ta<sub>Ti</sub><sup>•</sup> + 4 O<sub>O</sub><sup>×</sup> + ½ O<sub>2</sub>(g) + 2 e′
                </>
              )}
              {defectMode === 'vo-vacancy' && (
                <>
                  O<sub>O</sub><sup>×</sup> &nbsp;⇌&nbsp; ½ O<sub>2</sub>(g) + V<sub>O</sub><sup>••</sup> + 2 e′
                </>
              )}
              {defectMode === 'oi-interstitial' && (
                <>
                  ½ O<sub>2</sub>(g) + 2 e′ &nbsp;⇌&nbsp; O<sub>i</sub><sup>″</sup>
                </>
              )}
            </code>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed max-w-3xl">
            {activeSpec.description}
          </p>
        </div>
      </div>
    </div>
  );
};
