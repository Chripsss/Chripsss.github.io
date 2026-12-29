import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  RotateCcw,
  Pause,
  Play,
  Magnet,
  Layers,
  Eye,
  Crosshair,
  Flame,
} from 'lucide-react';
import { TTO_RESISTIVITY_DATA } from '../../data/datasets/ttoData';

type CameraPreset = 'cutaway' | 'exterior' | 'zone';
type ProcessStage = 'pre-pre' | 'pre-sputter' | 'main';

interface StageSpec {
  id: ProcessStage;
  shortLabel: string;
  title: string;
  duration: string;
  shutterOpen: boolean;
  gasNote: string;
  description: string;
}

const PROCESS_STAGES: StageSpec[] = [
  {
    id: 'pre-pre',
    shortLabel: '1 · Pre-Pre (5 min)',
    title: 'Pre-Pre Sputtering (Target Purge)',
    duration: '5 min',
    shutterOpen: false,
    gasNote: 'Pure Ar only (MFC1)',
    description:
      'Substrate shutter stays CLOSED while pure Ar⁺ plasma cleans surface oxide contaminants off the 2-inch Ti₀.₉₄Ta₀.₀₆O₂ ceramic target.',
  },
  {
    id: 'pre-sputter',
    shortLabel: '2 · Pre-Sputter (10 min)',
    title: 'Pre-Sputtering (Gas Equilibration)',
    duration: '10 min',
    shutterOpen: false,
    gasNote: 'Ar + O₂ stabilized',
    description:
      'Working gas mixture (Ar / O₂) stabilizes at P_total = 0.50 Pa under 100 W RF (reflected < 2 W) with the shutter still protecting the glass substrate.',
  },
  {
    id: 'main',
    shortLabel: '3 · Main Sputter (20–27 min)',
    title: 'Main Sputtering Deposition',
    duration: '20–27 min',
    shutterOpen: true,
    gasNote: 'Controlled f(O₂) flux',
    description:
      'Shutter swings OPEN. Energetic sputtered species (E_k ≈ 2–10 eV) cross the 25 mm gap and grow ~106 nm amorphous TTO on the downward-facing 5×5 mm glass substrate.',
  },
];

interface OxygenPreset {
  fO2Pct: number;
  label: string;
  plasmaHex: string;
  plumeHex: string;
  ionHex: string;
  isOptimal?: boolean;
}

const OXYGEN_PRESETS: OxygenPreset[] = [
  {
    fO2Pct: 0.0,
    label: '0.00%',
    plasmaHex: '#4F46E5',
    plumeHex: '#818CF8',
    ionHex: '#93C5FD',
  },
  {
    fO2Pct: 0.2,
    label: '0.20%',
    plasmaHex: '#7C3AED',
    plumeHex: '#C084FC',
    ionHex: '#DDD6FE',
    isOptimal: true,
  },
  {
    fO2Pct: 0.6,
    label: '0.60%',
    plasmaHex: '#9333EA',
    plumeHex: '#E879F9',
    ionHex: '#F5D0FE',
  },
  {
    fO2Pct: 0.8,
    label: '0.80%',
    plasmaHex: '#A21CAF',
    plumeHex: '#F0ABFC',
    ionHex: '#FBCFE8',
  },
  {
    fO2Pct: 0.95,
    label: '0.95%',
    plasmaHex: '#BE185D',
    plumeHex: '#F472B6',
    ionHex: '#FCE7F3',
  },
];

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  cutaway: {
    pos: [2.8, 2.35, 9.2],
    target: [0.25, 0.25, 0],
    label: 'Cutaway Chamber',
  },
  exterior: {
    pos: [0.6, 1.8, 12.2],
    target: [0.35, 0.2, 0],
    label: 'Full Exterior',
  },
  zone: {
    pos: [1.9, 1.05, 4.15],
    target: [0, 0.28, 0],
    label: 'Sputter Zone (25 mm)',
  },
};

function attachEdges(
  mesh: THREE.Mesh,
  parent: THREE.Group,
  edgeMat: THREE.LineBasicMaterial,
  threshold = 28
) {
  const eGeom = new THREE.EdgesGeometry(mesh.geometry, threshold);
  const segs = new THREE.LineSegments(eGeom, edgeMat);
  mesh.updateMatrix();
  segs.applyMatrix4(mesh.matrix);
  parent.add(segs);
}

/** Add a ring of hex bolts around a cylinder axis along Y, X, or Z. */
function addBoltRing(
  parent: THREE.Group,
  edgeGroup: THREE.Group,
  edgeMat: THREE.LineBasicMaterial,
  mat: THREE.Material,
  radius: number,
  count: number,
  boltRadius: number,
  boltLen: number,
  axis: 'x' | 'y' | 'z',
  center: [number, number, number]
) {
  const geo = new THREE.CylinderGeometry(boltRadius, boltRadius, boltLen, 6);
  for (let i = 0; i < count; i++) {
    const a = (i * Math.PI * 2) / count;
    const m = new THREE.Mesh(geo, mat);
    if (axis === 'y') {
      m.position.set(center[0] + Math.cos(a) * radius, center[1], center[2] + Math.sin(a) * radius);
    } else if (axis === 'x') {
      m.rotation.z = Math.PI / 2;
      m.position.set(center[0], center[1] + Math.cos(a) * radius, center[2] + Math.sin(a) * radius);
    } else {
      m.rotation.x = Math.PI / 2;
      m.position.set(center[0] + Math.cos(a) * radius, center[1] + Math.sin(a) * radius, center[2]);
    }
    parent.add(m);
    if (count <= 12) attachEdges(m, edgeGroup, edgeMat, 30);
  }
}

export interface MagnetronSputterViewerProps {
  compact?: boolean;
  interactive?: boolean;
}

export const MagnetronSputterViewer: React.FC<MagnetronSputterViewerProps> = ({
  compact = false,
  interactive = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [preset, setPreset] = useState<CameraPreset>('cutaway');
  const [stage, setStage] = useState<ProcessStage>('main');
  const [fO2Pct, setFO2Pct] = useState<number>(0.2);
  const [showBField, setShowBField] = useState<boolean>(true);
  const [showEdges, setShowEdges] = useState<boolean>(true);
  const [autoRotate, setAutoRotate] = useState<boolean>(compact);
  const [webglError, setWebglError] = useState<string | null>(null);

  const stageSpec = PROCESS_STAGES.find((s) => s.id === stage) ?? PROCESS_STAGES[2];
  const o2Preset = OXYGEN_PRESETS.find((o) => o.fO2Pct === fO2Pct) ?? OXYGEN_PRESETS[1];
  const matchedRho = TTO_RESISTIVITY_DATA.find((d) => Math.abs(d.fO2Pct - fO2Pct) < 0.005);

  // Refs synced to animation loop (zero React re-render overhead inside rAF)
  const stateRef = useRef({
    preset,
    stage,
    fO2Pct,
    showBField,
    showEdges,
    autoRotate,
  });
  stateRef.current = { preset, stage, fO2Pct, showBField, showEdges, autoRotate };

  const cameraGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...CAMERA_PRESETS.cutaway.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.cutaway.target),
    active: false,
  });

  useEffect(() => {
    if (compact) return;
    const cfg = CAMERA_PRESETS[preset];
    cameraGoalRef.current.pos.set(...cfg.pos);
    cameraGoalRef.current.target.set(...cfg.target);
    cameraGoalRef.current.active = true;
  }, [preset, compact]);

  const handleReset = () => {
    const cfg = CAMERA_PRESETS[preset];
    cameraGoalRef.current.pos.set(...cfg.pos);
    cameraGoalRef.current.target.set(...cfg.target);
    cameraGoalRef.current.active = true;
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
      setWebglError(err instanceof Error ? err.message : 'WebGL initialization failed');
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor('#0F0D18', 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#0F0D18', 20, 40);

    const initPos: [number, number, number] = compact
      ? [2.2, 1.95, 8.3]
      : CAMERA_PRESETS.cutaway.pos;
    const initTarget: [number, number, number] = compact
      ? [0.15, 0.12, 0]
      : CAMERA_PRESETS.cutaway.target;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(...initPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.6;
    controls.maxDistance = 20;
    controls.maxPolarAngle = Math.PI * 0.88;
    if (compact) {
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.enabled = interactive;
    }
    controls.update();

    const cancelGoal = () => {
      cameraGoalRef.current.active = false;
    };
    controls.addEventListener('start', cancelGoal);

    // Subtle dark laboratory stage lighting
    const hemi = new THREE.HemisphereLight('#E2E8F0', '#1E1B2E', 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.65);
    keyLight.position.set(7, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#A78BFA', 0.9);
    rimLight.position.set(-8, 4, -7);
    scene.add(rimLight);

    const llLamp = new THREE.PointLight('#F59E0B', 1.2, 6.5);
    llLamp.position.set(2.35, 0.35, 0.4);
    scene.add(llLamp);

    const plasmaLight = new THREE.PointLight('#8B5CF6', 4.5, 7.2, 1.5);
    plasmaLight.position.set(0, -0.05, 0);
    scene.add(plasmaLight);

    // Subtle lab floor grid
    const floorGrid = new THREE.GridHelper(24, 24, '#2E2646', '#1C1829');
    floorGrid.position.y = -2.35;
    scene.add(floorGrid);

    // Shared materials (resembling real UHV stainless, copper gaskets, ceramic, anodized parts)
    const matSteel = new THREE.MeshStandardMaterial({
      color: '#B8C0CC',
      metalness: 0.86,
      roughness: 0.28,
    });
    const matSteelDark = new THREE.MeshStandardMaterial({
      color: '#64748B',
      metalness: 0.82,
      roughness: 0.35,
    });
    const matChamberIn = new THREE.MeshStandardMaterial({
      color: '#2B2F3D',
      metalness: 0.65,
      roughness: 0.48,
      side: THREE.DoubleSide,
    });
    const matCopper = new THREE.MeshStandardMaterial({
      color: '#C28249',
      metalness: 0.85,
      roughness: 0.26,
    });
    const matOrangeValve = new THREE.MeshStandardMaterial({
      color: '#EA580C',
      metalness: 0.25,
      roughness: 0.42,
    });
    const matBlackGrip = new THREE.MeshStandardMaterial({
      color: '#1F2937',
      metalness: 0.15,
      roughness: 0.75,
    });
    const matYellowStripe = new THREE.MeshStandardMaterial({
      color: '#EAB308',
      metalness: 0.1,
      roughness: 0.55,
    });
    const matCeramic = new THREE.MeshStandardMaterial({
      color: '#E8E4DC',
      metalness: 0.05,
      roughness: 0.72,
    });
    const matTarget = new THREE.MeshStandardMaterial({
      color: '#4B5563',
      metalness: 0.35,
      roughness: 0.52,
    });
    const matRacetrack = new THREE.MeshStandardMaterial({
      color: '#222634',
      metalness: 0.4,
      roughness: 0.45,
    });
    const matMagnetN = new THREE.MeshStandardMaterial({
      color: '#DC2626',
      metalness: 0.25,
      roughness: 0.45,
    });
    const matMagnetS = new THREE.MeshStandardMaterial({
      color: '#2563EB',
      metalness: 0.25,
      roughness: 0.45,
    });
    const matSubstrate = new THREE.MeshStandardMaterial({
      color: '#C7D2FE',
      metalness: 0.2,
      roughness: 0.15,
      transparent: true,
      opacity: 0.78,
      emissive: '#4C1D95',
      emissiveIntensity: 0.18,
    });
    const matViewportGlass = new THREE.MeshPhysicalMaterial({
      color: '#D8B4FE',
      transparent: true,
      opacity: 0.16,
      roughness: 0.08,
      metalness: 0.05,
      transmission: 0.2,
      depthWrite: false,
    });
    const matEdge = new THREE.LineBasicMaterial({
      color: '#E2E8F0',
      transparent: true,
      opacity: 0.18,
    });
    const matEdgeCut = new THREE.LineBasicMaterial({
      color: '#C4B5FD',
      transparent: true,
      opacity: 0.28,
    });

    const machine = new THREE.Group();
    const edgeGroup = new THREE.Group();
    scene.add(machine);
    scene.add(edgeGroup);

    // =========================================================================
    // 1. MAIN DEPOSITION CHAMBER (Vertical Cylinder + Removable Front Cutaway)
    // =========================================================================
    const chamberR = 1.48;
    const chamberH = 3.05;
    // Back shell (always visible — opens cleanly toward viewer in cutaway mode)
    const backShell = new THREE.Mesh(
      new THREE.CylinderGeometry(chamberR, chamberR, chamberH, 48, 1, true, Math.PI * 0.42, Math.PI * 1.16),
      matSteel
    );
    machine.add(backShell);

    const backInner = new THREE.Mesh(
      new THREE.CylinderGeometry(chamberR - 0.06, chamberR - 0.06, chamberH - 0.08, 48, 1, true, Math.PI * 0.42, Math.PI * 1.16),
      matChamberIn
    );
    machine.add(backInner);

    // Top & bottom CF flanges
    const topFlange = new THREE.Mesh(new THREE.CylinderGeometry(1.66, 1.66, 0.2, 48), matSteel);
    topFlange.position.y = chamberH / 2 + 0.06;
    machine.add(topFlange);
    attachEdges(topFlange, edgeGroup, matEdge, 28);
    addBoltRing(machine, edgeGroup, matEdge, matSteelDark, 1.54, 12, 0.055, 0.08, 'y', [0, chamberH / 2 + 0.18, 0]);

    const botFlange = new THREE.Mesh(new THREE.CylinderGeometry(1.66, 1.66, 0.2, 48), matSteel);
    botFlange.position.y = -chamberH / 2 - 0.06;
    machine.add(botFlange);
    attachEdges(botFlange, edgeGroup, matEdge, 28);
    addBoltRing(machine, edgeGroup, matEdge, matSteelDark, 1.54, 12, 0.055, 0.08, 'y', [0, -chamberH / 2 - 0.18, 0]);

    // Front removable exterior shell + circular CF viewport (visible in "Full Exterior")
    const frontShellGroup = new THREE.Group();
    const frontShell = new THREE.Mesh(
      new THREE.CylinderGeometry(chamberR, chamberR, chamberH, 48, 1, true, -Math.PI * 0.42, Math.PI * 0.84),
      matSteel
    );
    frontShellGroup.add(frontShell);
    // Front circular CF viewport collar
    const vpCollar = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.12, 16, 40), matSteel);
    vpCollar.position.set(0, 0.05, chamberR + 0.02);
    frontShellGroup.add(vpCollar);
    const vpCopperRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.035, 12, 40), matCopper);
    vpCopperRing.position.set(0, 0.05, chamberR + 0.1);
    frontShellGroup.add(vpCopperRing);
    const vpGlass = new THREE.Mesh(new THREE.CircleGeometry(0.66, 40), matViewportGlass);
    vpGlass.position.set(0, 0.05, chamberR + 0.09);
    frontShellGroup.add(vpGlass);
    // Subtle bolts around viewport
    addBoltRing(frontShellGroup, edgeGroup, matEdge, matSteelDark, 0.82, 10, 0.038, 0.08, 'z', [0, 0.05, chamberR + 0.11]);
    // Angled side CF stub ports (echoing Fig. 13 chamber cluster)
    const stubGeo = new THREE.CylinderGeometry(0.32, 0.34, 0.32, 24);
    const stubPositions: { pos: [number, number, number]; rot: [number, number, number] }[] = [
      { pos: [-0.95, 1.0, 1.1], rot: [0.35, -0.5, 0.45] },
      { pos: [0.95, 1.0, 1.1], rot: [0.35, 0.5, -0.45] },
      { pos: [-0.95, -0.95, 1.1], rot: [-0.35, -0.5, -0.45] },
      { pos: [0.95, -0.95, 1.1], rot: [-0.35, 0.5, 0.45] },
    ];
    for (const s of stubPositions) {
      const m = new THREE.Mesh(stubGeo, matSteel);
      m.position.set(...s.pos);
      m.rotation.set(...s.rot);
      frontShellGroup.add(m);
    }
    machine.add(frontShellGroup);

    // Subtle cutaway vertical rim highlights
    const rimBarGeo = new THREE.BoxGeometry(0.05, chamberH, 0.07);
    const leftCutRim = new THREE.Mesh(rimBarGeo, matCopper);
    leftCutRim.position.set(-Math.sin(Math.PI * 0.42) * chamberR, 0, Math.cos(Math.PI * 0.42) * chamberR);
    machine.add(leftCutRim);
    const rightCutRim = new THREE.Mesh(rimBarGeo, matCopper);
    rightCutRim.position.set(Math.sin(Math.PI * 0.42) * chamberR, 0, Math.cos(Math.PI * 0.42) * chamberR);
    machine.add(rightCutRim);

    // Chamber support legs down to frame
    const legGeo = new THREE.CylinderGeometry(0.08, 0.09, 0.72, 12);
    for (const sx of [-1.05, 1.05]) {
      for (const sz of [-0.95, 0.95]) {
        const leg = new THREE.Mesh(legGeo, matSteelDark);
        leg.position.set(sx, -1.99, sz);
        machine.add(leg);
      }
    }

    // =========================================================================
    // 2. LEFT ASSEMBLY: TMP 1 + 3 MFC GAS LINES (Ar, O2, Ar+O2)
    // =========================================================================
    const leftDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.45, 32), matSteel);
    leftDuct.rotation.z = Math.PI / 2;
    leftDuct.position.set(-2.1, 0.05, 0);
    machine.add(leftDuct);
    attachEdges(leftDuct, edgeGroup, matEdge, 30);

    // TMP 1 main body
    const tmp1Body = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.52, 1.35, 32), matSteel);
    tmp1Body.rotation.z = Math.PI / 2;
    tmp1Body.position.set(-3.35, 0.05, 0);
    machine.add(tmp1Body);
    attachEdges(tmp1Body, edgeGroup, matEdge, 30);

    // TMP 1 rear cooling fan housing
    const tmp1Fan = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.98, 0.98), matBlackGrip);
    tmp1Fan.position.set(-4.12, 0.05, 0);
    machine.add(tmp1Fan);
    attachEdges(tmp1Fan, edgeGroup, matEdge, 24);
    const fanGrill = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 20), matSteelDark);
    fanGrill.rotation.z = Math.PI / 2;
    fanGrill.position.set(-4.29, 0.05, 0);
    machine.add(fanGrill);

    // Vacuum gauge dial on left duct
    const gaugeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 12), matSteelDark);
    gaugeStem.position.set(-2.25, 0.65, 0);
    machine.add(gaugeStem);
    const gaugeFace = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.1, 24), matCeramic);
    gaugeFace.rotation.x = Math.PI / 2;
    gaugeFace.position.set(-2.25, 0.98, 0);
    machine.add(gaugeFace);

    // 3 Color-coded MFC Gas Lines (MFC1 Pure Ar, MFC2 Pure O2, MFC3 Ar+O2)
    const mfcColors = ['#60A5FA', '#F472B6', '#A78BFA'];
    mfcColors.forEach((col, i) => {
      const zOff = (i - 1) * 0.22;
      const matLine = new THREE.MeshStandardMaterial({ color: col, metalness: 0.45, roughness: 0.35 });
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.35, 12), matLine);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(-2.05, 1.28 - i * 0.04, -0.55 + zOff);
      machine.add(pipe);
      const mfcBlock = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.14), matSteelDark);
      mfcBlock.position.set(-2.72, 1.28 - i * 0.04, -0.55 + zOff);
      machine.add(mfcBlock);
    });

    // =========================================================================
    // 3. RIGHT ASSEMBLY: MV23 GATE VALVE + LOAD-LOCK + TRANSFER ROD + TMP 2
    // =========================================================================
    // Connecting duct
    const rightDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.05, 24), matSteel);
    rightDuct.rotation.z = Math.PI / 2;
    rightDuct.position.set(1.9, 0.32, 0);
    machine.add(rightDuct);
    attachEdges(rightDuct, edgeGroup, matEdge, 30);

    // Iconic MV23 manual gate valve with orange vertical cap (Fig. 17)
    const valveBody = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.72, 0.62), matSteelDark);
    valveBody.position.set(2.15, 0.32, 0);
    machine.add(valveBody);
    attachEdges(valveBody, edgeGroup, matEdge, 24);
    const valveCap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.34, 18), matOrangeValve);
    valveCap.position.set(2.15, 0.85, 0);
    machine.add(valveCap);
    const valveKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 12), matYellowStripe);
    valveKnob.position.set(2.15, 1.08, 0);
    machine.add(valveKnob);

    // Vertical Load-Lock Chamber
    const llBody = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.55, 32), matSteel);
    llBody.position.set(3.02, 0.3, 0);
    machine.add(llBody);
    attachEdges(llBody, edgeGroup, matEdge, 28);
    const llTopFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.14, 32), matSteel);
    llTopFlange.position.set(3.02, 1.12, 0);
    machine.add(llTopFlange);
    const llViewport = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 24), matViewportGlass);
    llViewport.position.set(3.02, 1.2, 0);
    machine.add(llViewport);
    const llBotFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.14, 32), matSteel);
    llBotFlange.position.set(3.02, -0.52, 0);
    machine.add(llBotFlange);

    // Long magnetic linear transfer arm (rightward with black/yellow handle grip from Fig. 13)
    const armTube = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 2.35, 20), matSteel);
    armTube.rotation.z = Math.PI / 2;
    armTube.position.set(4.85, 0.32, 0);
    machine.add(armTube);
    const gripBlack = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.48, 20), matBlackGrip);
    gripBlack.rotation.z = Math.PI / 2;
    gripBlack.position.set(5.4, 0.32, 0);
    machine.add(gripBlack);
    const gripYellow = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.16, 20), matYellowStripe);
    gripYellow.rotation.z = Math.PI / 2;
    gripYellow.position.set(5.16, 0.32, 0);
    machine.add(gripYellow);

    // Lower TMP 2 under Load-Lock + corrugated roughing line to Rotary Vane Pump
    const tmp2 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.92, 24), matSteelDark);
    tmp2.position.set(3.02, -1.2, 0);
    machine.add(tmp2);
    attachEdges(tmp2, edgeGroup, matEdge, 28);
    const rotaryBox = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.72), matBlackGrip);
    rotaryBox.position.set(2.35, -2.02, -0.35);
    machine.add(rotaryBox);
    attachEdges(rotaryBox, edgeGroup, matEdge, 24);
    const flexCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(3.02, -1.66, 0),
      new THREE.Vector3(3.02, -2.0, -0.15),
      new THREE.Vector3(2.8, -2.02, -0.35),
    ]);
    const flexBellows = new THREE.Mesh(new THREE.TubeGeometry(flexCurve, 18, 0.08, 12, false), matSteel);
    machine.add(flexBellows);

    // =========================================================================
    // 4. INTERNAL SPUTTERING CORE (2-inch TTO Target, Shield, Magnets, 25 mm Gap)
    // =========================================================================
    const core = new THREE.Group();
    machine.add(core);

    // Water-cooled RF stem rising from bottom flange
    const rfStem = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.96, 24), matCopper);
    rfStem.position.y = -1.04;
    core.add(rfStem);

    // N-S-N permanent magnetron ring directly underneath target
    const magOuter = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.07, 12, 32), matMagnetN);
    magOuter.rotation.x = Math.PI / 2;
    magOuter.position.y = -0.58;
    core.add(magOuter);
    const magCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 24), matMagnetS);
    magCenter.position.y = -0.58;
    core.add(magCenter);

    // Copper backing plate
    const backingPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.09, 36), matCopper);
    backingPlate.position.y = -0.46;
    core.add(backingPlate);

    // 2-inch (50.8 mm) sintered Ti0.94Ta0.06O2 ceramic target disk (scaled r = 0.54)
    const targetDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.09, 40), matTarget);
    targetDisk.position.y = -0.37;
    core.add(targetDisk);
    attachEdges(targetDisk, edgeGroup, matEdgeCut, 30);

    // Concentric darkened erosion racetrack groove
    const racetrack = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.42, 48), matRacetrack);
    racetrack.rotation.x = -Math.PI / 2;
    racetrack.position.y = -0.323;
    core.add(racetrack);

    // Slotted cylindrical dark-space shield / chimney (matching Fig. 19 right photo!)
    for (let i = 0; i < 6; i++) {
      const arcStart = (i * Math.PI * 2) / 6 + 0.08;
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 0.62, 0.34, 10, 1, true, arcStart, Math.PI / 3 - 0.16),
        matSteel
      );
      seg.position.y = -0.42;
      core.add(seg);
    }

    // Top manipulator shaft + C-shaped stainless transfer puck (Fig. 14c!) + 5x5 mm glass substrate
    const topShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.8, 20), matSteel);
    topShaft.position.y = 1.18;
    core.add(topShaft);
    const puckMount = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.62, 0.12, 36), matSteelDark);
    puckMount.position.y = 0.78;
    core.add(puckMount);
    // C-shaped puck plate facing downward
    const cPuck = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.075, 12, 30, Math.PI * 1.65),
      matSteel
    );
    cPuck.rotation.x = Math.PI / 2;
    cPuck.rotation.z = Math.PI * 0.68;
    cPuck.position.y = 0.69;
    core.add(cPuck);
    // Glass substrate (5 x 5 mm scaled rectangle) facing downward at fixed 25 mm working gap
    const substrateMesh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.032, 0.34), matSubstrate);
    substrateMesh.position.y = 0.68;
    core.add(substrateMesh);
    attachEdges(substrateMesh, edgeGroup, matEdgeCut, 20);

    // Subtle 25 mm dimension indicator line on left side of gap
    const gapLinePts = [
      new THREE.Vector3(-0.78, -0.32, 0),
      new THREE.Vector3(-0.78, 0.68, 0),
      new THREE.Vector3(-0.85, -0.32, 0),
      new THREE.Vector3(-0.71, -0.32, 0),
      new THREE.Vector3(-0.85, 0.68, 0),
      new THREE.Vector3(-0.71, 0.68, 0),
    ];
    const gapLineGeo = new THREE.BufferGeometry().setFromPoints(gapLinePts);
    const gapLines = new THREE.LineSegments(
      gapLineGeo,
      new THREE.LineBasicMaterial({ color: '#A78BFA', transparent: true, opacity: 0.75 })
    );
    core.add(gapLines);

    // Animated Swinging Substrate Shutter (pivots on side shaft at x = -0.96, y = 0.35)
    const shutterPivot = new THREE.Group();
    shutterPivot.position.set(-0.96, 0.34, -0.1);
    const pivotRod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.35, 12), matSteel);
    pivotRod.position.set(0, 0.65, 0);
    shutterPivot.add(pivotRod);
    const shutterArm = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.032, 0.07), matSteelDark);
    shutterArm.position.set(0.48, 0, 0);
    shutterPivot.add(shutterArm);
    const shutterPaddle = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.038, 32), matSteel);
    shutterPaddle.position.set(0.96, 0, 0.1);
    shutterPivot.add(shutterPaddle);
    core.add(shutterPivot);

    // Toggleable 3D Toroidal Magnetic Field Arches (N -> S curving over racetrack)
    const bFieldGroup = new THREE.Group();
    const matBField = new THREE.LineBasicMaterial({
      color: '#38BDF8',
      transparent: true,
      opacity: 0.52,
    });
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI * 2) / 12;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const archCurve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(cosA * 0.44, -0.32, sinA * 0.44),
        new THREE.Vector3(cosA * 0.42, -0.02, sinA * 0.42),
        new THREE.Vector3(cosA * 0.17, -0.02, sinA * 0.17),
        new THREE.Vector3(cosA * 0.14, -0.32, sinA * 0.14)
      );
      const archGeo = new THREE.BufferGeometry().setFromPoints(archCurve.getPoints(20));
      bFieldGroup.add(new THREE.Line(archGeo, matBField));
    }
    core.add(bFieldGroup);

    // =========================================================================
    // 5. ANIMATED RF PLASMA TORUS, PLUME & DUAL-SPECIES PARTICLE SYSTEM
    // =========================================================================
    const plasmaRingMat = new THREE.MeshBasicMaterial({
      color: '#7C3AED',
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const plasmaTorus = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.088, 16, 48), plasmaRingMat);
    plasmaTorus.rotation.x = Math.PI / 2;
    plasmaTorus.position.y = -0.22;
    core.add(plasmaTorus);

    const plumeMat = new THREE.MeshBasicMaterial({
      color: '#C084FC',
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const plasmaPlume = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.5, 0.88, 32, 1, true), plumeMat);
    plasmaPlume.position.y = 0.22;
    core.add(plasmaPlume);

    // A) Trapped spiraling Ar+ / O2+ plasma ions hovering over racetrack
    const ION_COUNT = 120;
    const ionPos = new Float32Array(ION_COUNT * 3);
    const ionAngle = new Float32Array(ION_COUNT);
    const ionRad = new Float32Array(ION_COUNT);
    const ionHeight = new Float32Array(ION_COUNT);
    const ionSpeed = new Float32Array(ION_COUNT);
    for (let i = 0; i < ION_COUNT; i++) {
      ionAngle[i] = Math.random() * Math.PI * 2;
      ionRad[i] = 0.2 + Math.random() * 0.24;
      ionHeight[i] = -0.28 + Math.random() * 0.22;
      ionSpeed[i] = 2.4 + Math.random() * 2.2;
    }
    const ionGeo = new THREE.BufferGeometry();
    ionGeo.setAttribute('position', new THREE.BufferAttribute(ionPos, 3));
    const ionMat = new THREE.PointsMaterial({
      color: '#DDD6FE',
      size: 0.048,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ionPoints = new THREE.Points(ionGeo, ionMat);
    core.add(ionPoints);

    // B) Sputtered neutral Ti/Ta/O flux streaming upward (blocked when shutter CLOSED!)
    const FLUX_COUNT = 140;
    const fluxPos = new Float32Array(FLUX_COUNT * 3);
    const fluxAge = new Float32Array(FLUX_COUNT);
    const fluxLife = new Float32Array(FLUX_COUNT);
    const fluxStartR = new Float32Array(FLUX_COUNT);
    const fluxStartA = new Float32Array(FLUX_COUNT);
    const fluxSpread = new Float32Array(FLUX_COUNT);
    for (let i = 0; i < FLUX_COUNT; i++) {
      fluxAge[i] = Math.random();
      fluxLife[i] = 0.55 + Math.random() * 0.55;
      fluxStartR[i] = 0.22 + Math.random() * 0.2;
      fluxStartA[i] = Math.random() * Math.PI * 2;
      fluxSpread[i] = (Math.random() - 0.35) * 0.22;
    }
    const fluxGeo = new THREE.BufferGeometry();
    fluxGeo.setAttribute('position', new THREE.BufferAttribute(fluxPos, 3));
    const fluxMat = new THREE.PointsMaterial({
      color: '#F5F3FF',
      size: 0.038,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const fluxPoints = new THREE.Points(fluxGeo, fluxMat);
    core.add(fluxPoints);

    // Dynamic color lerp targets
    const targetPlasmaCol = new THREE.Color('#7C3AED');
    const targetPlumeCol = new THREE.Color('#C084FC');
    const targetIonCol = new THREE.Color('#DDD6FE');

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentShutterAngle = 1.28; // OPEN at start (matches stage 'main')
    let filmDepositProgress = 0.35;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const s = stateRef.current;
      const o2 = OXYGEN_PRESETS.find((o) => o.fO2Pct === s.fO2Pct) ?? OXYGEN_PRESETS[1];
      const st = PROCESS_STAGES.find((p) => p.id === s.stage) ?? PROCESS_STAGES[2];

      // Cutaway shell & toggles
      frontShellGroup.visible = s.preset === 'exterior';
      bFieldGroup.visible = s.showBField;
      edgeGroup.visible = s.showEdges;

      // Smoothly transition shutter paddle angle (0 = CLOSED directly under substrate, 1.32 rad = OPEN)
      const desiredAngle = st.shutterOpen ? 1.32 : 0.0;
      currentShutterAngle += (desiredAngle - currentShutterAngle) * Math.min(dt * 4.5, 1);
      shutterPivot.rotation.y = currentShutterAngle;

      // Smooth plasma hue toward selected f(O2)
      targetPlasmaCol.set(o2.plasmaHex);
      targetPlumeCol.set(o2.plumeHex);
      targetIonCol.set(o2.ionHex);
      plasmaRingMat.color.lerp(targetPlasmaCol, Math.min(dt * 5, 1));
      plumeMat.color.lerp(targetPlumeCol, Math.min(dt * 5, 1));
      ionMat.color.lerp(targetIonCol, Math.min(dt * 5, 1));
      plasmaLight.color.lerp(targetPlasmaCol, Math.min(dt * 5, 1));

      // Subtle RF plasma shimmer
      const pulse = 1 + 0.08 * Math.sin(elapsed * 9.5) + 0.04 * Math.sin(elapsed * 21.0);
      plasmaLight.intensity = 4.1 * pulse;
      plasmaRingMat.opacity = 0.58 + 0.1 * Math.sin(elapsed * 7.2);
      plumeMat.opacity = (st.shutterOpen ? 0.24 : 0.13) * pulse;
      plasmaPlume.scale.set(1, st.shutterOpen ? 1.0 : 0.62, 1);
      plasmaPlume.position.y = st.shutterOpen ? 0.22 : 0.02;

      // Thin-film iridescent violet tint builds gently on substrate during Main Sputter
      if (st.shutterOpen) {
        filmDepositProgress = Math.min(1, filmDepositProgress + dt * 0.16);
      }
      matSubstrate.emissiveIntensity = 0.12 + filmDepositProgress * 0.5;
      matSubstrate.color.set('#C7D2FE').lerp(new THREE.Color('#8B5CF6'), filmDepositProgress * 0.45);

      // Update trapped racetrack ions
      const ionArr = ionGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < ION_COUNT; i++) {
        ionAngle[i] += ionSpeed[i] * dt;
        const r = ionRad[i] + 0.025 * Math.sin(elapsed * 6 + i);
        const y = ionHeight[i] + 0.03 * Math.cos(elapsed * 5 + i * 1.7);
        ionArr[i * 3] = Math.cos(ionAngle[i]) * r;
        ionArr[i * 3 + 1] = y;
        ionArr[i * 3 + 2] = Math.sin(ionAngle[i]) * r;
      }
      ionGeo.attributes.position.needsUpdate = true;

      // Update upward sputtered flux (stopped cleanly at shutter height y=0.31 when closed!)
      const fluxCeiling = currentShutterAngle < 0.6 ? 0.305 : 0.665;
      const fluxArr = fluxGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < FLUX_COUNT; i++) {
        fluxAge[i] += dt / fluxLife[i];
        if (fluxAge[i] > 1) fluxAge[i] -= 1;
        const p = fluxAge[i];
        const r0 = fluxStartR[i];
        const r = Math.max(0.02, r0 + p * fluxSpread[i]);
        const y = -0.31 + p * (fluxCeiling + 0.31);
        fluxArr[i * 3] = Math.cos(fluxStartA[i]) * r;
        fluxArr[i * 3 + 1] = y;
        fluxArr[i * 3 + 2] = Math.sin(fluxStartA[i]) * r;
      }
      fluxGeo.attributes.position.needsUpdate = true;

      // Smooth eased camera preset transition
      if (cameraGoalRef.current.active) {
        const k = Math.min(dt * 4.2, 1);
        camera.position.lerp(cameraGoalRef.current.pos, k);
        controls.target.lerp(cameraGoalRef.current.target, k);
        if (
          camera.position.distanceTo(cameraGoalRef.current.pos) < 0.03 &&
          controls.target.distanceTo(cameraGoalRef.current.target) < 0.03
        ) {
          cameraGoalRef.current.active = false;
        }
      }

      controls.autoRotate = s.autoRotate;
      controls.autoRotateSpeed = compact ? 0.65 : 0.8;
      controls.update();
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const nw = Math.max(container.clientWidth, 260);
      const nh = Math.max(container.clientHeight, 260);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.removeEventListener('start', cancelGoal);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [compact, interactive]);

  if (compact) {
    return (
      <div className={`relative w-full h-full bg-[#0F0D18] overflow-hidden ${interactive ? '' : 'pointer-events-none'}`}>
        {webglError ? (
          <img
            src="./media/utrip-sputter-machine.webp"
            alt="RF Magnetron Sputtering System at Hitosugi Lab"
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            ref={containerRef}
            className={`w-full h-full ${interactive ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
          />
        )}
        {interactive && !webglError && (
          <div className="pointer-events-none absolute top-3 right-3 rounded-sm border border-white/15 bg-[#0B0A14]/80 backdrop-blur-sm px-2 py-1 font-mono text-[10px] text-white/80">
            Interactive 3D · Drag to orbit
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[#E5E3EC] bg-white overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E5E3EC] bg-[#FAF9FC]">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#6D28D9]" />
            <h4 className="font-serif text-base font-semibold text-[#111118] tracking-tight">
              Interactive 3D RF Magnetron Sputtering System
            </h4>
          </div>
          <p className="font-mono text-[10.5px] text-[#6B687A] mt-0.5">
            Procedural Reconstruction · Hitosugi Lab UHV Chamber (Fig. 13, 14c, 17 &amp; 19)
          </p>
        </div>

        {/* Utility Toggles */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowBField((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded border text-[11px] font-medium transition-colors ${
              showBField
                ? 'bg-sky-50 border-sky-300 text-sky-800'
                : 'bg-white border-[#E5E3EC] text-[#373545] hover:border-[#6D28D9]'
            }`}
            title="Toggle toroidal magnetron B-field arches"
          >
            <Magnet className="w-3.5 h-3.5" />
            B-Field
          </button>
          <button
            type="button"
            onClick={() => setShowEdges((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded border text-[11px] font-medium transition-colors ${
              showEdges
                ? 'bg-[#F5F3FF] border-[#6D28D9] text-[#5B21B6]'
                : 'bg-white border-[#E5E3EC] text-[#373545] hover:border-[#6D28D9]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Edges
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded border text-[11px] font-medium transition-colors ${
              autoRotate
                ? 'bg-[#F5F3FF] border-[#6D28D9] text-[#5B21B6]'
                : 'bg-white border-[#E5E3EC] text-[#373545] hover:border-[#6D28D9]'
            }`}
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            Orbit
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#E5E3EC] bg-white text-[11px] font-medium text-[#373545] hover:border-[#6D28D9] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Camera Presets & 3-Stage Protocol Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 px-4 py-2.5 border-b border-[#E5E3EC] bg-white">
        {/* Camera Preset Switcher */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#6B687A] mr-1">
            <Eye className="w-3 h-3" />
            View:
          </span>
          {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((key) => {
            const active = preset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPreset(key)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
                  active
                    ? 'bg-[#111118] border-[#111118] text-white'
                    : 'bg-[#FAF9FC] border-[#E5E3EC] text-[#373545] hover:border-[#6D28D9]'
                }`}
              >
                {key === 'zone' && <Crosshair className="w-3 h-3" />}
                {CAMERA_PRESETS[key].label}
              </button>
            );
          })}
        </div>

        {/* 3-Stage Shutter Protocol */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#6B687A] mr-1">
            <Flame className="w-3 h-3 text-[#6D28D9]" />
            Stage:
          </span>
          {PROCESS_STAGES.map((st) => {
            const active = stage === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStage(st.id)}
                className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
                  active
                    ? 'bg-[#6D28D9] border-[#6D28D9] text-white'
                    : 'bg-[#FAF9FC] border-[#E5E3EC] text-[#373545] hover:border-[#C4B5FD] hover:text-[#5B21B6]'
                }`}
              >
                {st.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D WebGL Canvas */}
      <div className="relative h-[380px] sm:h-[430px] w-full bg-[#0F0D18]">
        {webglError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
            <p className="font-serif text-base font-semibold">3D WebGL View Unavailable</p>
            <p className="text-xs text-white/70 mt-1 max-w-md">{webglError}</p>
          </div>
        ) : (
          <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        )}

        {/* Top-left subtle legend */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-2.5 rounded border border-white/15 bg-[#0B0A14]/80 backdrop-blur-sm px-2.5 py-1.5 font-mono text-[10px] text-white/85">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#EA580C]" /> MV23 Gate Valve
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: o2Preset.plasmaHex }} /> RF Plasma
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8]" /> B-Field
          </span>
        </div>

        {/* Top-right orbit hint */}
        <div className="pointer-events-none absolute top-3 right-3 rounded border border-white/15 bg-[#0B0A14]/75 backdrop-blur-sm px-2 py-1 font-mono text-[10px] text-white/70">
          Drag to orbit · Scroll to zoom
        </div>

        {/* Bottom-left f(O2) Plasma Chemistry Selector */}
        <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-1 rounded border border-white/15 bg-[#0B0A14]/85 backdrop-blur-sm p-1.5">
          <span className="font-mono text-[10px] text-white/65 px-1.5">f(O₂):</span>
          {OXYGEN_PRESETS.map((o2) => {
            const active = o2.fO2Pct === fO2Pct;
            return (
              <button
                key={o2.label}
                type="button"
                onClick={() => setFO2Pct(o2.fO2Pct)}
                className={`px-2 py-0.5 rounded font-mono text-[10.5px] transition-colors ${
                  active
                    ? 'bg-[#6D28D9] text-white font-semibold'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                {o2.label}
                {o2.isOptimal ? ' ★' : ''}
              </button>
            );
          })}
        </div>

        {/* Bottom-right Shutter State Pill */}
        <div className="pointer-events-none absolute bottom-3 right-3 rounded border border-white/15 bg-[#0B0A14]/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[10.5px]">
          <span className="text-white/60 mr-1.5">SHUTTER</span>
          <span className={stageSpec.shutterOpen ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
            {stageSpec.shutterOpen ? 'OPEN' : 'CLOSED'}
          </span>
        </div>
      </div>

      {/* Live Process Telemetry Footer */}
      <div className="px-4 py-3 border-t border-[#E5E3EC] bg-[#FAF9FC] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded border border-violet-200 bg-violet-50 font-mono text-[10px] font-semibold text-violet-800">
              {stageSpec.title}
            </span>
            <span className="font-mono text-[10.5px] text-[#475569]">
              {stageSpec.gasNote} · {stageSpec.duration}
            </span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">{stageSpec.description}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-x-5 gap-y-1.5 shrink-0 border-t md:border-t-0 md:border-l border-[#E5E3EC] pt-2 md:pt-0 md:pl-4 font-mono tabular-nums text-[11px]">
          <div>
            <span className="text-[#6B687A] block text-[9.5px]">RF POWER</span>
            <strong className="text-[#111118]">100 W · 13.56 MHz</strong>
          </div>
          <div>
            <span className="text-[#6B687A] block text-[9.5px]">PRESSURE / GAP</span>
            <strong className="text-[#111118]">0.50 Pa · 25 mm</strong>
          </div>
          <div>
            <span className="text-[#6B687A] block text-[9.5px]">BASE VACUUM</span>
            <strong className="text-[#0F766E]">&lt; 2.0×10⁻⁴ Pa</strong>
          </div>
          <div>
            <span className="text-[#6B687A] block text-[9.5px]">
              POST-ANNEAL <span className="normal-case">ρ</span>
            </span>
            <strong className={o2Preset.isOptimal ? 'text-[#6D28D9]' : 'text-[#111118]'}>
              {matchedRho ? `${matchedRho.resistivityMOhmCm.toFixed(2)} mΩ·cm` : '—'}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
};
