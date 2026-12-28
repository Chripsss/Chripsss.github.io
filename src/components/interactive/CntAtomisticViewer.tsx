import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCcw, Pause, Play } from 'lucide-react';

interface AtomTemplate {
  theta: number;
  baseZ: number;
  ringIdx: number;
}

interface BondTemplate {
  a: number;
  b: number;
  restLen: number;
  isAxial: boolean;
  midZ: number;
}

const N_CHIRAL = 8; // (8,8) armchair SWCNT
const A_CC = 1.42; // C-C bond length in Angstroms
const TUBE_RADIUS = (3 * N_CHIRAL * A_CC) / (2 * Math.PI); // ~5.424 A
const PERIOD_Z = Math.sqrt(3) * A_CC; // ~2.4595 A
const N_RINGS = 11;
const INITIAL_LENGTH = (N_RINGS - 0.5) * PERIOD_Z; // ~25.8 A
const POISSON_RATIO = 0.16;

function buildArmchairCnt(): {
  atoms: AtomTemplate[];
  bonds: BondTemplate[];
} {
  const atoms: AtomTemplate[] = [];
  const dThetaShort = A_CC / TUBE_RADIUS;

  for (let k = 0; k < N_RINGS; k++) {
    const zA = k * PERIOD_Z - INITIAL_LENGTH * 0.5;
    const zB = (k + 0.5) * PERIOD_Z - INITIAL_LENGTH * 0.5;

    for (let m = 0; m < N_CHIRAL; m++) {
      const baseThetaA = (2 * Math.PI * m) / N_CHIRAL;
      atoms.push({ theta: baseThetaA, baseZ: zA, ringIdx: k * 2 });
      atoms.push({ theta: baseThetaA + dThetaShort, baseZ: zA, ringIdx: k * 2 });
    }
    if (k < N_RINGS - 1) {
      for (let m = 0; m < N_CHIRAL; m++) {
        const baseThetaB = (2 * Math.PI * (m + 0.5)) / N_CHIRAL;
        atoms.push({ theta: baseThetaB, baseZ: zB, ringIdx: k * 2 + 1 });
        atoms.push({ theta: baseThetaB + dThetaShort, baseZ: zB, ringIdx: k * 2 + 1 });
      }
    }
  }

  // Detect nearest-neighbor bonds (C-C ~ 1.42 A)
  const bonds: BondTemplate[] = [];
  const coords = atoms.map((at) => new THREE.Vector3(TUBE_RADIUS * Math.cos(at.theta), at.baseZ, TUBE_RADIUS * Math.sin(at.theta)));

  for (let i = 0; i < atoms.length; i++) {
    for (let j = i + 1; j < atoms.length; j++) {
      const d = coords[i].distanceTo(coords[j]);
      if (d > 1.2 && d < 1.65) {
        const dz = Math.abs(coords[i].y - coords[j].y);
        bonds.push({
          a: i,
          b: j,
          restLen: d,
          isAxial: dz > 0.4,
          midZ: (atoms[i].baseZ + atoms[j].baseZ) * 0.5,
        });
      }
    }
  }

  return { atoms, bonds };
}

// Compute deformed atom position and whether a bond fractures at given percent strain
function computeDeformedAtom(
  at: AtomTemplate,
  strainPct: number,
  out: THREE.Vector3
): void {
  const eps = strainPct / 100;
  // Deterministic slight roughness near central plane for realistic jagged rupture
  const angularJitter = Math.sin(at.theta * 3.0) * 0.9 + Math.cos(at.theta * 5.0) * 0.45;
  const crackCenter = angularJitter;

  // Necking starts modestly above 18% strain
  const normDist = Math.abs(at.baseZ) / (INITIAL_LENGTH * 0.5);
  const neckFactor = eps > 0.18 ? Math.exp(-normDist * normDist * 5.5) * (eps - 0.18) * 0.45 : 0;
  const radius = TUBE_RADIUS * (1 - POISSON_RATIO * Math.min(eps, 0.31) - neckFactor);

  let y = at.baseZ * (1 + Math.min(eps, 0.318));

  // Beyond ~32% strain, open a central rupture gap and slightly recoil each half
  if (strainPct > 31.8) {
    const post = (strainPct - 31.8) / 3.2; // 0..1
    const gapHalf = 1.9 * Math.pow(post, 0.85) + 0.55;
    const sign = at.baseZ >= crackCenter ? 1 : -1;
    // Slight elastic snap-back of the bulk ends
    y = at.baseZ * 1.255 + sign * gapHalf;
  }

  out.set(radius * Math.cos(at.theta), y, radius * Math.sin(at.theta));
}

function getBondColor(localStrain: number, target: THREE.Color): void {
  const cSlate = new THREE.Color('#64748B');
  const cPurple = new THREE.Color('#7C3AED');
  const cAmber = new THREE.Color('#D97706');
  const cCrimson = new THREE.Color('#DC2626');

  if (localStrain <= 0.14) {
    target.copy(cSlate).lerp(cPurple, localStrain / 0.14);
  } else if (localStrain <= 0.27) {
    target.copy(cPurple).lerp(cAmber, (localStrain - 0.14) / 0.13);
  } else {
    target.copy(cAmber).lerp(cCrimson, Math.min(1, (localStrain - 0.27) / 0.08));
  }
}

export interface CntAtomisticViewerProps {
  className?: string;
}

export const CntAtomisticViewer: React.FC<CntAtomisticViewerProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [strainPct, setStrainPct] = useState<number>(12);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [webglError, setWebglError] = useState<string | null>(null);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const autoRotateRef = useRef(autoRotate);
  const updateLatticeRef = useRef<((strain: number) => void) | null>(null);

  autoRotateRef.current = autoRotate;

  const handleResetView = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(17, 11, 24);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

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
    camera.position.set(17, 11, 24);
    cameraRef.current = camera;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.0;
    controls.minDistance = 12;
    controls.maxDistance = 55;
    controlsRef.current = controls;

    // Orient nanotube group slightly tilted for editorial composition
    const tubeGroup = new THREE.Group();
    tubeGroup.rotation.z = Math.PI * 0.5; // horizontal along X axis!
    scene.add(tubeGroup);

    // Lighting
    scene.add(new THREE.HemisphereLight('#FFFFFF', '#E5E3EC', 1.15));
    const key = new THREE.DirectionalLight('#FFFFFF', 1.35);
    key.position.set(14, 18, 16);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#C4B5FD', 0.7);
    rim.position.set(-15, -8, -12);
    scene.add(rim);

    // Build CNT template
    const { atoms, bonds } = buildArmchairCnt();

    const atomGeom = new THREE.SphereGeometry(0.32, 16, 16);
    const atomMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      metalness: 0.35,
      roughness: 0.3,
    });
    const atomInst = new THREE.InstancedMesh(atomGeom, atomMat, atoms.length);
    atomInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    tubeGroup.add(atomInst);

    const bondGeom = new THREE.CylinderGeometry(0.115, 0.115, 1, 10);
    const bondMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      metalness: 0.25,
      roughness: 0.38,
    });
    const bondInst = new THREE.InstancedMesh(bondGeom, bondMat, bonds.length);
    bondInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    tubeGroup.add(bondInst);

    // Scratch objects for zero-GC updates
    const positions = atoms.map(() => new THREE.Vector3());
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);
    const dir = new THREE.Vector3();
    const mid = new THREE.Vector3();
    const tmpColor = new THREE.Color();
    const baseAtomColor = new THREE.Color('#334155');
    const tipAtomColor = new THREE.Color('#6D28D9');
    const severedAtomColor = new THREE.Color('#DC2626');

    const updateLattice = (currentStrain: number) => {
      const brokenFlag = new Uint8Array(atoms.length);

      for (let i = 0; i < atoms.length; i++) {
        computeDeformedAtom(atoms[i], currentStrain, positions[i]);
      }

      // Update bonds first to identify severed atoms
      for (let b = 0; b < bonds.length; b++) {
        const bond = bonds[b];
        const pa = positions[bond.a];
        const pb = positions[bond.b];
        dir.subVectors(pb, pa);
        const len = dir.length();

        const isFractured = currentStrain > 31.8 && len > 2.35;
        if (isFractured) {
          brokenFlag[bond.a] = 1;
          brokenFlag[bond.b] = 1;
          dummy.position.set(0, 0, 0);
          dummy.scale.set(0, 0, 0);
          dummy.updateMatrix();
          bondInst.setMatrixAt(b, dummy.matrix);
        } else {
          mid.copy(pa).addScaledVector(dir, 0.5);
          dummy.position.copy(mid);
          dummy.quaternion.setFromUnitVectors(up, dir.normalize());
          // Slight thinning as bond stretches
          const thin = Math.max(0.62, 1 - (currentStrain / 100) * 0.7);
          dummy.scale.set(thin, len, thin);
          dummy.updateMatrix();
          bondInst.setMatrixAt(b, dummy.matrix);

          const bondStretch = Math.max(0, (len - bond.restLen) / bond.restLen);
          const colorMetric = bond.isAxial
            ? bondStretch * 1.15 + (currentStrain / 100) * 0.25
            : (currentStrain / 100) * 0.65;
          getBondColor(colorMetric, tmpColor);
          bondInst.setColorAt(b, tmpColor);
        }
      }
      bondInst.instanceMatrix.needsUpdate = true;
      if (bondInst.instanceColor) bondInst.instanceColor.needsUpdate = true;

      // Update atoms
      for (let i = 0; i < atoms.length; i++) {
        const isEnd = atoms[i].ringIdx === 0 || atoms[i].ringIdx === (N_RINGS - 1) * 2;
        dummy.position.copy(positions[i]);
        dummy.quaternion.identity();
        const s = brokenFlag[i] ? 1.12 : isEnd ? 1.05 : 1.0;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        atomInst.setMatrixAt(i, dummy.matrix);

        if (brokenFlag[i]) {
          atomInst.setColorAt(i, severedAtomColor);
        } else if (isEnd) {
          atomInst.setColorAt(i, tipAtomColor);
        } else {
          atomInst.setColorAt(i, baseAtomColor);
        }
      }
      atomInst.instanceMatrix.needsUpdate = true;
      if (atomInst.instanceColor) atomInst.instanceColor.needsUpdate = true;
    };

    updateLatticeRef.current = updateLattice;
    updateLattice(strainPct);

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
      atomGeom.dispose();
      atomMat.dispose();
      bondGeom.dispose();
      bondMat.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (updateLatticeRef.current) {
      updateLatticeRef.current(strainPct);
    }
  }, [strainPct]);

  const regimeLabel =
    strainPct <= 2.5
      ? { text: 'Linear Elastic Regime', cls: 'bg-teal-50 border-teal-200 text-teal-800' }
      : strainPct <= 28
      ? { text: 'Nonlinear Elastic Stretching', cls: 'bg-violet-50 border-violet-200 text-violet-800' }
      : strainPct <= 31.8
      ? { text: 'Approaching UTS / Bond Saturation', cls: 'bg-amber-50 border-amber-200 text-amber-800' }
      : { text: 'Catastrophic Brittle Fracture', cls: 'bg-rose-50 border-rose-200 text-rose-800' };

  return (
    <div className={`rounded-lg border border-[#E5E3EC] bg-white overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#E5E3EC] bg-[#FAF9FC]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6D28D9]">
              Interactive Schematic Lattice
            </span>
            <span className="text-[#D1CFE0]">·</span>
            <span className="font-mono text-[11px] text-[#6B687A] tabular-nums">
              (8,8) Armchair SWCNT · r ≈ 5.4 Å · L₀ ≈ 25.8 Å
            </span>
          </div>
          <h4 className="font-serif text-base font-semibold text-[#111118] leading-tight mt-0.5">
            Tensile Deformation &amp; Bond Rupture Preview
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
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

      {/* 3D Canvas */}
      <div className="relative h-[320px] sm:h-[360px] w-full bg-[#FAF9FC]">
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

        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
          <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono font-semibold ${regimeLabel.cls}`}>
            {regimeLabel.text}
          </span>
        </div>

        {/* Bond strain color bar */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-md border border-[#E5E3EC] bg-white/90 backdrop-blur-sm px-2.5 py-1.5 text-[10px] font-mono text-[#373545]">
          <span>Low strain</span>
          <span
            className="w-24 h-2 rounded-full"
            style={{
              background: 'linear-gradient(90deg, #64748B 0%, #7C3AED 40%, #D97706 76%, #DC2626 100%)',
            }}
          />
          <span>Rupture</span>
        </div>

        <div className="pointer-events-none absolute top-3 right-3 rounded border border-[#E5E3EC] bg-white/85 backdrop-blur-sm px-2 py-1 text-[10px] font-mono text-[#6B687A]">
          Drag to orbit · Scroll to zoom
        </div>
      </div>

      {/* Strain slider bar */}
      <div className="px-4 py-3.5 border-t border-[#E5E3EC] bg-white space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="cnt-strain-slider" className="text-xs font-semibold text-[#111118]">
            Axial Strain Preview
          </label>
          <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
            <span className="text-[#6B687A]">
              L ≈ <strong className="text-[#111118]">{(INITIAL_LENGTH * (1 + Math.min(strainPct, 31.8) / 100)).toFixed(1)} Å</strong>
            </span>
            <span className="px-2 py-0.5 rounded bg-[#F5F3FF] border border-[#DDD6FE] text-[#5B21B6] font-semibold">
              ε = {strainPct.toFixed(1)}%
            </span>
          </div>
        </div>

        <input
          id="cnt-strain-slider"
          type="range"
          min={0}
          max={35}
          step={0.2}
          value={strainPct}
          onChange={(e) => setStrainPct(parseFloat(e.target.value))}
          className="w-full h-1.5 bg-[#E5E3EC] rounded-lg appearance-none cursor-pointer accent-[#6D28D9]"
        />

        <div className="flex justify-between font-mono text-[10px] text-[#6B687A] tabular-nums">
          <span>0% (Equilibrium)</span>
          <span>15% (Elastic)</span>
          <span className="text-[#B45309]">31.2% (UTS)</span>
          <span className="text-[#DC2626]">35% (Fractured)</span>
        </div>
      </div>
    </div>
  );
};
