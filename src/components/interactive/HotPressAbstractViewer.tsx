import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  RotateCcw,
  Pause,
  Play,
  Layers,
  Eye,
  Flame,
  Activity,
} from 'lucide-react';
import {
  EIS_PRESSING_SERIES,
  EIS_PRESSURE_SERIES,
  type EisSeries,
} from '../../data/datasets/eisData';

export interface HotPressAbstractViewerProps {
  compact?: boolean;
  interactive?: boolean;
}

type DatasetMode = 'pressure' | 'protocol';
type CameraPreset = 'abstract' | 'press' | 'nyquist';

interface ConditionMeta {
  id: string;
  shortLabel: string;
  fullTitle: string;
  color: string;
  ramCompression: number; // 0 = open gap, 1 = max 10 MPa stroke
  thermalGlow: number; // 0 = cool/ambient, 1 = 200 °C heating element
  isOptimal?: boolean;
  phaseNote: string;
  capDisplay: string;
  rDisplay: string;
  description: string;
}

const PRESSURE_META: ConditionMeta[] = [
  {
    id: 'smhp-5mpa',
    shortLabel: '5 MPa',
    fullTitle: 'SMHP 5 MPa · Under-Consolidated',
    color: '#A78BFA',
    ramCompression: 0.42,
    thermalGlow: 0.9,
    phaseNote: 'Resistive arc (R_ct = 567.5 mΩ)',
    capDisplay: 'Ohmic-limited',
    rDisplay: 'R₀ = 323.5 mΩ',
    description:
      'Insufficient compaction leaves interfacial gaps between the RHAC/CMC film and 60M SS316 mesh, producing a pronounced charge-transfer semicircle and near-resistive low-frequency response.',
  },
  {
    id: 'smhp-7mpa',
    shortLabel: '7 MPa ★',
    fullTitle: 'SMHP 7 MPa · Peak Capacitive Ideality',
    color: '#E11D48',
    ramCompression: 0.72,
    thermalGlow: 1.0,
    isOptimal: true,
    phaseNote: '−82.9° blocking tail (steepest)',
    capDisplay: '501 μF @ 1 Hz',
    rDisplay: 'R₀ = 295.0 mΩ',
    description:
      'Optimal hot-pressing window eliminates the interfacial semicircle and locks carbon/CMC binder into the 3D mesh weave while keeping internal ion channels wide open.',
  },
  {
    id: 'smhp-8mpa',
    shortLabel: '8 MPa ★',
    fullTitle: 'SMHP 8 MPa · Max Charge Storage',
    color: '#F59E0B',
    ramCompression: 0.84,
    thermalGlow: 1.0,
    isOptimal: true,
    phaseNote: '−77.1° capacitive tail',
    capDisplay: '576 μF @ 1 Hz',
    rDisplay: 'R₀ = 214.0 mΩ',
    description:
      'Maximizes double-layer capacitance across the compaction matrix (+15% vs. 7 MPa, +20% vs. 10 MPa) with the lowest high-frequency ohmic intercept in the 500-step sweep.',
  },
  {
    id: 'smhp-10mpa',
    shortLabel: '10 MPa',
    fullTitle: 'SMHP 10 MPa · Over-Compacted',
    color: '#38BDF8',
    ramCompression: 1.0,
    thermalGlow: 1.0,
    phaseNote: '−79.3° capacitive tail',
    capDisplay: '478 μF @ 1 Hz',
    rDisplay: 'R₀ = 320.0 mΩ',
    description:
      'Excess mechanical compaction begins collapsing mesoporosity and increasing tortuosity, raising ohmic resistance and trimming low-frequency capacitance below the 7–8 MPa optimum.',
  },
];

const PROTOCOL_META: ConditionMeta[] = [
  {
    id: 'smnp',
    shortLabel: 'SMNP',
    fullTitle: 'SMNP · Mesh, Non-Pressed',
    color: '#A78BFA',
    ramCompression: 0.0,
    thermalGlow: 0.0,
    phaseNote: '−86.6° peak / Warburg slope',
    capDisplay: '0.535 mF @ 1 Hz',
    rDisplay: 'R_s = 4.998 Ω',
    description:
      'Unpressed electrode coated onto etched 60M SS316 mesh retains high contact resistance and low capacitance due to loose binder–metal contact.',
  },
  {
    id: 'sscp',
    shortLabel: 'SSCP',
    fullTitle: 'SSCP · Shim, Cold-Pressed',
    color: '#F43F5E',
    ramCompression: 0.78,
    thermalGlow: 0.0,
    phaseNote: 'Non-stationary drift (KK violation)',
    capDisplay: '13.23 mF (drift)',
    rDisplay: 'R_s = 10.704 Ω',
    description:
      'Room-temperature pressing on planar SS316 shim fails to relax CMC polymer chains, resulting in high series resistance and interfacial drift at low frequency.',
  },
  {
    id: 'sshp',
    shortLabel: 'SSHP ★',
    fullTitle: 'SSHP · Shim, Hot-Pressed (10 MPa)',
    color: '#14B8A6',
    ramCompression: 1.0,
    thermalGlow: 1.0,
    isOptimal: true,
    phaseNote: '79.0° blocking tail (stable)',
    capDisplay: '5.651 mF (10.6×)',
    rDisplay: 'R_s = 0.607 Ω',
    description:
      'Thermal consolidation (200 °C element / 100 °C platen) cuts 100 kHz series resistance by 94.3% vs. cold-pressed shim and lifts 1.0 Hz capacitance 10.6-fold vs. unpressed mesh.',
  },
];

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  abstract: {
    pos: [0.6, 2.35, 9.6],
    target: [0.15, 0.25, 0],
    label: 'Full 3D Abstract',
  },
  press: {
    pos: [-2.0, 1.35, 5.2],
    target: [-2.45, 0.1, 0],
    label: 'Hot-Press Stack',
  },
  nyquist: {
    pos: [3.2, 2.0, 5.25],
    target: [2.25, 0.3, 0],
    label: '3D Nyquist Stage',
  },
};

function attachEdges(
  mesh: THREE.Mesh,
  parent: THREE.Group,
  edgeMat: THREE.LineBasicMaterial,
  threshold = 26
) {
  const eGeom = new THREE.EdgesGeometry(mesh.geometry, threshold);
  const segs = new THREE.LineSegments(eGeom, edgeMat);
  mesh.updateMatrix();
  segs.applyMatrix4(mesh.matrix);
  parent.add(segs);
}

/** Build a normalized 3D Nyquist curve (Tube + vertical curtain ribbon + 1 Hz marker) from real EisSeries data. */
function buildNyquistSlice(
  series: EisSeries,
  colorHex: string,
  zOffset: number,
  maxZReal: number,
  maxNegZImag: number,
  plotW: number,
  plotH: number
): {
  group: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  tubeMat: THREE.MeshStandardMaterial;
  curtainMat: THREE.MeshBasicMaterial;
  peakMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  const originX = -plotW / 2;

  // Sort high-freq -> low-freq so pulse bead sweeps naturally from 100 kHz -> 1.0 Hz
  const ordered = [...series.points].sort((a, b) => b.freqHz - a.freqHz);

  // Deduplicate closely spaced points to keep CatmullRomCurve3 & TubeGeometry non-degenerate
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < ordered.length; i++) {
    const p = ordered[i];
    const x = originX + (Math.max(0, Math.min(p.zRealOhm, maxZReal)) / maxZReal) * plotW;
    const y = (Math.max(0, Math.min(p.negZImagOhm, maxNegZImag)) / maxNegZImag) * plotH;
    const v = new THREE.Vector3(x, y, zOffset);
    if (pts.length === 0 || pts[pts.length - 1].distanceTo(v) > 0.045) {
      pts.push(v);
    } else if (i === ordered.length - 1 && pts[pts.length - 1].distanceTo(v) > 0.005) {
      pts.push(v);
    }
  }
  if (pts.length < 2) {
    const p0 = pts[0] ?? new THREE.Vector3(originX + 0.02, 0.01, zOffset);
    pts.push(new THREE.Vector3(p0.x + 0.09, p0.y + 0.03, zOffset));
  }

  const curve = new THREE.CatmullRomCurve3(pts);
  const col = new THREE.Color(colorHex);

  const tubeMat = new THREE.MeshStandardMaterial({
    color: col,
    emissive: col,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.2,
    transparent: true,
    opacity: 0.9,
  });
  const tubeGeo = new THREE.TubeGeometry(curve, 96, 0.042, 10, false);
  const tube = new THREE.Mesh(tubeGeo, tubeMat);
  group.add(tube);

  // Translucent vertical area curtain down to -Z'' = 0 plane
  const samples = curve.getPoints(72);
  const verts = new Float32Array((samples.length - 1) * 6 * 3);
  let k = 0;
  for (let i = 0; i < samples.length - 1; i++) {
    const a = samples[i];
    const b = samples[i + 1];
    // tri 1
    verts[k++] = a.x; verts[k++] = 0; verts[k++] = a.z;
    verts[k++] = b.x; verts[k++] = 0; verts[k++] = b.z;
    verts[k++] = b.x; verts[k++] = b.y; verts[k++] = b.z;
    // tri 2
    verts[k++] = a.x; verts[k++] = 0; verts[k++] = a.z;
    verts[k++] = b.x; verts[k++] = b.y; verts[k++] = b.z;
    verts[k++] = a.x; verts[k++] = a.y; verts[k++] = a.z;
  }
  const curtainGeo = new THREE.BufferGeometry();
  curtainGeo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  const curtainMat = new THREE.MeshBasicMaterial({
    color: col,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const curtain = new THREE.Mesh(curtainGeo, curtainMat);
  group.add(curtain);

  // Glowing 1.0 Hz endpoint sphere
  const lastPt = pts[pts.length - 1];
  const peakMat = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    emissive: col,
    emissiveIntensity: 0.9,
    roughness: 0.15,
    transparent: true,
    opacity: 0.95,
  });
  const peak = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), peakMat);
  peak.position.copy(lastPt);
  group.add(peak);

  return { group, curve, tubeMat, curtainMat, peakMat };
}

export const HotPressAbstractViewer: React.FC<HotPressAbstractViewerProps> = ({
  compact = false,
  interactive = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<DatasetMode>('pressure');
  const [selectedId, setSelectedId] = useState<string>('smhp-7mpa');
  const [preset, setPreset] = useState<CameraPreset>('abstract');
  const [showEdges, setShowEdges] = useState<boolean>(true);
  const [autoRotate, setAutoRotate] = useState<boolean>(compact);
  const [webglError, setWebglError] = useState<string | null>(null);

  const metaList = mode === 'pressure' ? PRESSURE_META : PROTOCOL_META;
  const activeMeta = metaList.find((m) => m.id === selectedId) ?? metaList[0];

  const stateRef = useRef({ mode, selectedId, showEdges, autoRotate });
  stateRef.current = { mode, selectedId, showEdges, autoRotate };

  const cameraGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...CAMERA_PRESETS.abstract.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.abstract.target),
    active: false,
  });

  // Switch dataset defaults cleanly
  const handleModeChange = (nextMode: DatasetMode) => {
    setMode(nextMode);
    setSelectedId(nextMode === 'pressure' ? 'smhp-7mpa' : 'sshp');
  };

  useEffect(() => {
    if (compact) return;
    const cfg = CAMERA_PRESETS[preset];
    cameraGoalRef.current.pos.set(...cfg.pos);
    cameraGoalRef.current.target.set(...cfg.target);
    cameraGoalRef.current.active = true;
  }, [preset, compact]);

  // Auto-cycle compaction pressure gently in compact preview mode
  useEffect(() => {
    if (!compact) return;
    const ids = PRESSURE_META.map((m) => m.id);
    let idx = 1; // start at 7 MPa
    const timer = window.setInterval(() => {
      idx = (idx + 1) % ids.length;
      setSelectedId(ids[idx]);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [compact]);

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
      setWebglError(err instanceof Error ? err.message : 'WebGL unavailable');
      return;
    }

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 220);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor('#0F0D18', 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#0F0D18', 18, 36);

    const initPos: [number, number, number] = compact
      ? [0.45, 2.05, 8.7]
      : CAMERA_PRESETS.abstract.pos;
    const initTarget: [number, number, number] = compact
      ? [0.05, 0.22, 0]
      : CAMERA_PRESETS.abstract.target;

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(...initPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.8;
    controls.maxDistance = 18;
    controls.maxPolarAngle = Math.PI * 0.85;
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

    // Stage lighting
    scene.add(new THREE.HemisphereLight('#E2E8F0', '#1E1B2E', 0.9));
    const key = new THREE.DirectionalLight('#FFFFFF', 1.6);
    key.position.set(6, 10, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#A78BFA', 0.95);
    rim.position.set(-7, 5, -6);
    scene.add(rim);
    const heatLight = new THREE.PointLight('#F97316', 2.2, 5.5, 1.5);
    heatLight.position.set(-2.4, 0.05, 0.6);
    scene.add(heatLight);
    const nyquistLight = new THREE.PointLight('#8B5CF6', 2.6, 7.5, 1.4);
    nyquistLight.position.set(2.2, 1.1, 0.8);
    scene.add(nyquistLight);

    // Subtle lab grid
    const floorGrid = new THREE.GridHelper(22, 22, '#2E2646', '#1B1728');
    floorGrid.position.y = -1.75;
    scene.add(floorGrid);

    const edgeGroup = new THREE.Group();
    scene.add(edgeGroup);
    const matEdge = new THREE.LineBasicMaterial({
      color: '#E2E8F0',
      transparent: true,
      opacity: 0.22,
    });

    // Shared materials
    const matAlum = new THREE.MeshStandardMaterial({
      color: '#C7CFD9',
      metalness: 0.8,
      roughness: 0.32,
    });
    const matSteelDark = new THREE.MeshStandardMaterial({
      color: '#3F4756',
      metalness: 0.78,
      roughness: 0.36,
    });
    const matChrome = new THREE.MeshStandardMaterial({
      color: '#E2E8F0',
      metalness: 0.94,
      roughness: 0.14,
    });
    const matCarbon = new THREE.MeshStandardMaterial({
      color: '#1C1E26',
      metalness: 0.08,
      roughness: 0.88,
    });
    const matMeshWire = new THREE.MeshStandardMaterial({
      color: '#94A3B8',
      metalness: 0.85,
      roughness: 0.3,
    });
    const matHeaterGlow = new THREE.MeshStandardMaterial({
      color: '#F97316',
      emissive: '#EA580C',
      emissiveIntensity: 1.2,
      roughness: 0.35,
    });
    const matRedCable = new THREE.MeshStandardMaterial({
      color: '#DC2626',
      metalness: 0.1,
      roughness: 0.45,
    });

    // =========================================================================
    // LEFT HALF: 3D HYDRAULIC HOT-PRESS ASSEMBLY (x centered at -2.4)
    // =========================================================================
    const pressGroup = new THREE.Group();
    pressGroup.position.set(-2.4, 0, 0);
    scene.add(pressGroup);

    const pressEdgeGroup = new THREE.Group();
    pressEdgeGroup.position.copy(pressGroup.position);
    edgeGroup.add(pressEdgeGroup);

    // Base stabilizer feet (front-back extruded T-slot rails matching Graphical Abstract)
    for (const sx of [-1.25, 1.25]) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 2.05), matAlum);
      foot.position.set(sx, -1.65, 0);
      pressGroup.add(foot);
      attachEdges(foot, pressEdgeGroup, matEdge);

      // Vertical H-frame column
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.65, 0.2), matAlum);
      col.position.set(sx, 0.28, 0);
      pressGroup.add(col);
      attachEdges(col, pressEdgeGroup, matEdge);
    }

    // Lower cross-beam platen rail
    const lowBeam = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.26, 0.42), matAlum);
    lowBeam.position.set(0, -0.78, 0);
    pressGroup.add(lowBeam);
    attachEdges(lowBeam, pressEdgeGroup, matEdge);

    // Upper header cross-beam
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.26, 0.38), matAlum);
    topBeam.position.set(0, 1.98, 0);
    pressGroup.add(topBeam);
    attachEdges(topBeam, pressEdgeGroup, matEdge);

    // Hydraulic cylinder mounted on top beam extending down
    const cylBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.18, 28), matAlum);
    cylBody.position.set(0, 1.46, 0);
    pressGroup.add(cylBody);
    attachEdges(cylBody, pressEdgeGroup, matEdge, 30);

    const cylCap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 28), matSteelDark);
    cylCap.position.set(0, 2.1, 0);
    pressGroup.add(cylCap);

    // Fixed lower heated platen
    const lowerPlaten = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.22, 1.12), matSteelDark);
    lowerPlaten.position.set(0, -0.54, 0);
    pressGroup.add(lowerPlaten);
    attachEdges(lowerPlaten, pressEdgeGroup, matEdge);

    // Embedded thermal heater bars inside lower platen
    const lowerBar1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.56, 12), matHeaterGlow);
    lowerBar1.rotation.z = Math.PI / 2;
    lowerBar1.position.set(0, -0.54, 0.28);
    pressGroup.add(lowerBar1);
    const lowerBar2 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.56, 12), matHeaterGlow);
    lowerBar2.rotation.z = Math.PI / 2;
    lowerBar2.position.set(0, -0.54, -0.28);
    pressGroup.add(lowerBar2);

    // Red insulated heating-element power cable (iconic signature from Graphical Abstract!)
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.78, -0.54, 0.28),
      new THREE.Vector3(1.42, -0.68, 0.35),
      new THREE.Vector3(1.62, -1.25, 0.18),
      new THREE.Vector3(1.55, -1.68, -0.22),
      new THREE.Vector3(0.95, -1.7, -0.55),
    ]);
    const redCable = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 28, 0.036, 10, false), matRedCable);
    pressGroup.add(redCable);

    // 60M Woven SS316 Mesh Grid sitting on lower platen
    const meshGroup = new THREE.Group();
    meshGroup.position.set(0, -0.41, 0);
    const wireCount = 11;
    const wireGeoX = new THREE.CylinderGeometry(0.012, 0.012, 1.14, 6);
    wireGeoX.rotateZ(Math.PI / 2);
    const wireGeoZ = new THREE.CylinderGeometry(0.012, 0.012, 0.86, 6);
    wireGeoZ.rotateX(Math.PI / 2);
    for (let i = 0; i < wireCount; i++) {
      const f = (i / (wireCount - 1) - 0.5) * 0.82;
      const wx = new THREE.Mesh(wireGeoX, matMeshWire);
      wx.position.set(0, 0, f);
      meshGroup.add(wx);
    }
    for (let j = 0; j < 13; j++) {
      const f = (j / 12 - 0.5) * 1.12;
      const wz = new THREE.Mesh(wireGeoZ, matMeshWire);
      wz.position.set(f, 0.012, 0);
      meshGroup.add(wz);
    }
    pressGroup.add(meshGroup);

    // Porous RHAC / CMC electrode coating layer (visibly compacts as ram presses down!)
    const electrodeMat = matCarbon.clone();
    const electrodeLayer = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.24, 0.84), electrodeMat);
    electrodeLayer.position.set(0, -0.27, 0);
    pressGroup.add(electrodeLayer);

    // Subtle RHAC porous surface granules sitting on top of electrode layer
    const granuleGroup = new THREE.Group();
    const granGeo = new THREE.DodecahedronGeometry(0.036, 0);
    for (let i = 0; i < 36; i++) {
      const gx = ((i % 9) - 4) * 0.115 + (Math.sin(i * 12.7) * 0.02);
      const gz = (Math.floor(i / 9) - 1.5) * 0.18 + (Math.cos(i * 8.3) * 0.02);
      const g = new THREE.Mesh(granGeo, matCarbon);
      g.position.set(gx, 0, gz);
      granuleGroup.add(g);
    }
    granuleGroup.position.y = -0.145;
    pressGroup.add(granuleGroup);

    // Moving Hydraulic Ram Piston + Upper Heated Platen Assembly
    const ramAssembly = new THREE.Group();
    const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 1.35, 24), matChrome);
    pistonRod.position.y = 0.85;
    ramAssembly.add(pistonRod);
    const upperPlaten = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.22, 1.08), matSteelDark);
    upperPlaten.position.y = 0.14;
    ramAssembly.add(upperPlaten);
    const upperHeatBar = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 1.52, 12), matHeaterGlow);
    upperHeatBar.rotation.z = Math.PI / 2;
    upperHeatBar.position.set(0, 0.14, 0.26);
    ramAssembly.add(upperHeatBar);
    pressGroup.add(ramAssembly);

    // Process Flow Arrow Bridge linking Hot-Press -> 3D Nyquist Plot
    const bridgeGroup = new THREE.Group();
    bridgeGroup.position.set(-0.2, 0.12, 0);
    const bridgeMat = new THREE.MeshStandardMaterial({
      color: '#A78BFA',
      emissive: '#6D28D9',
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.85,
    });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.72, 16), bridgeMat);
    shaft.rotation.z = -Math.PI / 2;
    bridgeGroup.add(shaft);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.28, 16), bridgeMat);
    cone.rotation.z = -Math.PI / 2;
    cone.position.x = 0.45;
    bridgeGroup.add(cone);
    scene.add(bridgeGroup);

    // =========================================================================
    // RIGHT HALF: 3D ILLUMINATED NYQUIST COMPARISON STAGE (x centered at +2.35)
    // =========================================================================
    const nyquistStage = new THREE.Group();
    nyquistStage.position.set(2.35, -1.05, 0);
    scene.add(nyquistStage);

    const PLOT_W = 3.2;
    const PLOT_H = 2.65;
    const PLOT_D = 2.15;

    // Dark-glass base plate for Nyquist Z' / condition plane
    const plotBase = new THREE.Mesh(
      new THREE.BoxGeometry(PLOT_W + 0.4, 0.08, PLOT_D + 0.45),
      new THREE.MeshStandardMaterial({ color: '#171426', metalness: 0.35, roughness: 0.55 })
    );
    plotBase.position.y = -0.04;
    nyquistStage.add(plotBase);

    // Crisp coordinate grid lines on floor & back wall
    const axisPts: THREE.Vector3[] = [];
    const gxSteps = 4;
    for (let i = 0; i <= gxSteps; i++) {
      const x = -PLOT_W / 2 + (i / gxSteps) * PLOT_W;
      axisPts.push(new THREE.Vector3(x, 0.004, -PLOT_D / 2), new THREE.Vector3(x, 0.004, PLOT_D / 2));
      axisPts.push(new THREE.Vector3(x, 0.004, -PLOT_D / 2), new THREE.Vector3(x, PLOT_H, -PLOT_D / 2));
    }
    const gySteps = 4;
    for (let j = 0; j <= gySteps; j++) {
      const y = (j / gySteps) * PLOT_H;
      axisPts.push(new THREE.Vector3(-PLOT_W / 2, y, -PLOT_D / 2), new THREE.Vector3(PLOT_W / 2, y, -PLOT_D / 2));
    }
    const gridLines = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(axisPts),
      new THREE.LineBasicMaterial({ color: '#4C436D', transparent: true, opacity: 0.55 })
    );
    nyquistStage.add(gridLines);

    // Main X (Z'), Y (-Z''), Z (Condition) axes edges
    const mainAxesPts = [
      new THREE.Vector3(-PLOT_W / 2, 0.01, PLOT_D / 2), new THREE.Vector3(PLOT_W / 2 + 0.12, 0.01, PLOT_D / 2),
      new THREE.Vector3(-PLOT_W / 2, 0.01, -PLOT_D / 2), new THREE.Vector3(-PLOT_W / 2, PLOT_H + 0.12, -PLOT_D / 2),
      new THREE.Vector3(-PLOT_W / 2, 0.01, -PLOT_D / 2), new THREE.Vector3(-PLOT_W / 2, 0.01, PLOT_D / 2 + 0.12),
    ];
    nyquistStage.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(mainAxesPts),
        new THREE.LineBasicMaterial({ color: '#C4B5FD', transparent: true, opacity: 0.85 })
      )
    );

    // Build Pressure mode slices (SMHP 5 / 7 / 8 / 10 MPa)
    const pressureGroup = new THREE.Group();
    const pressureSlices: Record<string, ReturnType<typeof buildNyquistSlice>> = {};
    PRESSURE_META.forEach((meta, i) => {
      const s = EIS_PRESSURE_SERIES.find((e) => e.id === meta.id);
      if (!s) return;
      const zOff = -PLOT_D * 0.36 + (i / (PRESSURE_META.length - 1)) * (PLOT_D * 0.72);
      const built = buildNyquistSlice(s, meta.color, zOff, 90, 360, PLOT_W, PLOT_H);
      pressureSlices[meta.id] = built;
      pressureGroup.add(built.group);
    });
    nyquistStage.add(pressureGroup);

    // Build Protocol mode slices (SMNP / SSCP / SSHP)
    const protocolGroup = new THREE.Group();
    const protocolSlices: Record<string, ReturnType<typeof buildNyquistSlice>> = {};
    PROTOCOL_META.forEach((meta, i) => {
      const s = EIS_PRESSING_SERIES.find((e) => e.id === meta.id);
      if (!s) return;
      const zOff = -PLOT_D * 0.32 + (i / (PROTOCOL_META.length - 1)) * (PLOT_D * 0.64);
      const built = buildNyquistSlice(s, meta.color, zOff, 85, 320, PLOT_W, PLOT_H);
      protocolSlices[meta.id] = built;
      protocolGroup.add(built.group);
    });
    nyquistStage.add(protocolGroup);

    // Animated traveling frequency-sweep pulse bead (100 kHz -> 1.0 Hz) along active Nyquist curve
    const sweepBeadMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
    const sweepBead = new THREE.Mesh(new THREE.SphereGeometry(0.088, 16, 16), sweepBeadMat);
    nyquistStage.add(sweepBead);
    const sweepHaloMat = new THREE.MeshBasicMaterial({
      color: '#C4B5FD',
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sweepHalo = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), sweepHaloMat);
    nyquistStage.add(sweepHalo);

    // Animation loop
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentRam = 0.72;
    let currentHeat = 1.0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const s = stateRef.current;
      const isPressure = s.mode === 'pressure';
      pressureGroup.visible = isPressure;
      protocolGroup.visible = !isPressure;
      edgeGroup.visible = s.showEdges;

      const list = isPressure ? PRESSURE_META : PROTOCOL_META;
      const sel = list.find((m) => m.id === s.selectedId) ?? list[0];
      const activeSlices = isPressure ? pressureSlices : protocolSlices;

      // Smoothly animate hydraulic ram stroke & electrode thickness compression
      currentRam += (sel.ramCompression - currentRam) * Math.min(dt * 4.5, 1);
      // Ram y-offset: 0 = raised open (+0.48), 1 = tight pressed (-0.28)
      ramAssembly.position.y = 0.48 - currentRam * 0.76;
      const thickness = 0.28 - currentRam * 0.145;
      electrodeLayer.scale.y = thickness / 0.24;
      electrodeLayer.position.y = -0.4 + thickness / 2;
      granuleGroup.position.y = -0.4 + thickness + 0.008;

      // Smooth thermal heater glow (200 °C orange-red vs cool slate for cold/unpressed)
      currentHeat += (sel.thermalGlow - currentHeat) * Math.min(dt * 4.0, 1);
      matHeaterGlow.emissiveIntensity = currentHeat * (1.15 + 0.18 * Math.sin(elapsed * 4.5));
      matHeaterGlow.color.set('#475569').lerp(new THREE.Color('#F97316'), currentHeat);
      heatLight.intensity = currentHeat * 2.4;

      // Highlight selected 3D Nyquist curve vs dimmed comparison curves
      for (const [id, slice] of Object.entries(activeSlices)) {
        const isSel = id === sel.id;
        const targetTubeOp = isSel ? 1.0 : 0.26;
        const targetCurtainOp = isSel ? 0.28 : 0.05;
        const targetEmissive = isSel ? 0.85 : 0.12;
        slice.tubeMat.opacity += (targetTubeOp - slice.tubeMat.opacity) * Math.min(dt * 6, 1);
        slice.curtainMat.opacity += (targetCurtainOp - slice.curtainMat.opacity) * Math.min(dt * 6, 1);
        slice.tubeMat.emissiveIntensity += (targetEmissive - slice.tubeMat.emissiveIntensity) * Math.min(dt * 6, 1);
        slice.peakMat.opacity = isSel ? 1.0 : 0.35;
      }

      // Sweep bead travels along active Nyquist curve from 100 kHz -> 1.0 Hz
      const activeSlice = activeSlices[sel.id];
      if (activeSlice && activeSlice.curve.points.length >= 2) {
        const t = Math.min(0.995, Math.max(0.005, (elapsed * 0.32) % 1));
        const pt = activeSlice.curve.getPointAt(t);
        if (pt && Number.isFinite(pt.x) && Number.isFinite(pt.y) && Number.isFinite(pt.z)) {
          sweepBead.position.copy(pt);
          sweepHalo.position.copy(pt);
        }
        sweepHaloMat.color.set(sel.color);
        nyquistLight.color.set(sel.color);
        const pulse = 0.88 + 0.24 * Math.sin(elapsed * 8.0);
        sweepHalo.scale.setScalar(pulse);
      }

      // Subtle floating bridge pulse
      bridgeGroup.position.x = -0.2 + Math.sin(elapsed * 2.8) * 0.06;

      // Smooth camera preset transitions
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
      controls.autoRotateSpeed = compact ? 0.55 : 0.7;
      controls.update();
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const nw = Math.max(container.clientWidth, 240);
      const nh = Math.max(container.clientHeight, 180);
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
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.Line ||
          obj instanceof THREE.LineSegments
        ) {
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
      <div
        className={`relative w-full h-full bg-[#0F0D18] overflow-hidden ${
          interactive ? '' : 'pointer-events-none'
        }`}
      >
        {webglError ? (
          <img
            src="./media/rhac-fig7.webp"
            alt="RHAC Supercapacitor Hot-Pressing & Nyquist EIS Comparison"
            className="w-full h-full object-contain bg-white p-2"
          />
        ) : (
          <div
            ref={containerRef}
            className={`w-full h-full ${
              interactive ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
            }`}
          />
        )}
        {/* Minimal live state badge */}
        {!webglError && (
          <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1.5">
            <span className="rounded-sm border border-white/15 bg-[#0B0A14]/80 backdrop-blur-sm px-2 py-1 font-mono text-[10px] text-white/85 flex items-center gap-1.5">
              <span
                className="inline-block w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: activeMeta.color }}
              />
              {activeMeta.shortLabel}
            </span>
            {interactive && (
              <span className="hidden sm:inline-block rounded-sm border border-white/15 bg-[#0B0A14]/80 backdrop-blur-sm px-2 py-1 font-mono text-[10px] text-white/75">
                Drag to orbit
              </span>
            )}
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
              3D Graphical Abstract · Hydraulic Hot-Pressing &amp; Nyquist EIS
            </h4>
          </div>
          <p className="font-mono text-[10.5px] text-[#6B687A] mt-0.5">
            Synchronized 3D Consolidation Rig &amp; Real Measured Broadband EIS (1.0 Hz–100 kHz, 10 mV AC)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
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

      {/* Mode + Camera Preset Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 px-4 py-2.5 border-b border-[#E5E3EC] bg-white">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#6B687A] mr-1">
            <Activity className="w-3 h-3 text-[#6D28D9]" />
            Dataset:
          </span>
          <button
            type="button"
            onClick={() => handleModeChange('pressure')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
              mode === 'pressure'
                ? 'bg-[#6D28D9] border-[#6D28D9] text-white'
                : 'bg-[#FAF9FC] border-[#E5E3EC] text-[#373545] hover:border-[#C4B5FD]'
            }`}
          >
            Compaction Pressure (5–10 MPa)
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('protocol')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
              mode === 'protocol'
                ? 'bg-[#6D28D9] border-[#6D28D9] text-white'
                : 'bg-[#FAF9FC] border-[#E5E3EC] text-[#373545] hover:border-[#C4B5FD]'
            }`}
          >
            Pressing Protocol (SMNP/SSCP/SSHP)
          </button>
        </div>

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
                className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors ${
                  active
                    ? 'bg-[#111118] border-[#111118] text-white'
                    : 'bg-[#FAF9FC] border-[#E5E3EC] text-[#373545] hover:border-[#6D28D9]'
                }`}
              >
                {CAMERA_PRESETS[key].label}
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

        {/* Top-left axis & heater legend */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-2.5 rounded border border-white/15 bg-[#0B0A14]/80 backdrop-blur-sm px-2.5 py-1.5 font-mono text-[10px] text-white/85">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#F97316]" /> 200 °C Element
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#94A3B8]" /> 60M SS316 Mesh
          </span>
          <span className="text-white/60">X: Z′ · Y: −Z″ · Z: Slice</span>
        </div>

        <div className="pointer-events-none absolute top-3 right-3 rounded border border-white/15 bg-[#0B0A14]/75 backdrop-blur-sm px-2 py-1 font-mono text-[10px] text-white/70">
          Drag to orbit · Scroll to zoom
        </div>

        {/* Bottom-left Condition Selector */}
        <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-1 rounded border border-white/15 bg-[#0B0A14]/85 backdrop-blur-sm p-1.5">
          {metaList.map((m) => {
            const active = m.id === activeMeta.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded font-mono text-[10.5px] transition-colors ${
                  active
                    ? 'bg-white/15 text-white font-semibold ring-1 ring-white/40'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                {m.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Bottom-right Thermal State Badge */}
        <div className="pointer-events-none absolute bottom-3 right-3 rounded border border-white/15 bg-[#0B0A14]/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[10.5px] flex items-center gap-1.5">
          <Flame
            className={`w-3 h-3 ${
              activeMeta.thermalGlow > 0.2 ? 'text-orange-400' : 'text-slate-400'
            }`}
          />
          <span className={activeMeta.thermalGlow > 0.2 ? 'text-orange-300 font-semibold' : 'text-slate-300'}>
            {activeMeta.thermalGlow > 0.2 ? 'HOT-PRESS (200 / 100 °C)' : 'AMBIENT (NO HEAT)'}
          </span>
        </div>
      </div>

      {/* Live Telemetry Footer */}
      <div className="px-4 py-3 border-t border-[#E5E3EC] bg-[#FAF9FC] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border font-mono text-[10px] font-semibold bg-white text-[#111118]"
              style={{ borderColor: activeMeta.color }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeMeta.color }} />
              {activeMeta.fullTitle}
            </span>
            <span className="font-mono text-[10.5px] text-[#475569]">{activeMeta.phaseNote}</span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">{activeMeta.description}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-x-5 gap-y-1.5 shrink-0 border-t md:border-t-0 md:border-l border-[#E5E3EC] pt-2 md:pt-0 md:pl-4 font-mono tabular-nums text-[11px]">
          <div>
            <span className="text-[#6B687A] block text-[9.5px]">OHMIC / SERIES</span>
            <strong className="text-[#111118]">{activeMeta.rDisplay}</strong>
          </div>
          <div>
            <span className="text-[#6B687A] block text-[9.5px]">1.0 HZ STORAGE</span>
            <strong className="text-[#6D28D9]">{activeMeta.capDisplay}</strong>
          </div>
          <div className="col-span-2 sm:col-span-1 md:col-span-2">
            <span className="text-[#6B687A] block text-[9.5px]">EQUIVALENT CIRCUIT</span>
            <strong className="text-[#0F766E] text-[10px]">
              L<sub>HF</sub>–R<sub>0</sub>–(R<sub>ct</sub>∥CPE<sub>int</sub>)–CPE<sub>DL</sub>
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
};
