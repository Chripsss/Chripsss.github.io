import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ExternalLink, Layers, Maximize2, Pause, Play, RotateCcw, Workflow } from 'lucide-react';

export interface ThermotalkersAssemblyViewerProps {
  compact?: boolean;
  interactive?: boolean;
  className?: string;
}

const ONSHAPE_URL =
  'https://cad.onshape.com/documents/8980ee64fae7dcde96c3e1ee/w/b0fc9457772dae52b31b9e12/e/db6b0db92af0a8c1e0c79672';

const MODEL_PATH = './models/thermotalkers-assembly-v4.glb?v=2';
const PRINCIPLE_SVG = './media/thermotalkers-working-principle.svg';

// Exploded-view offset vectors (in normalized Three.js Y-up units; 1 unit ≈ 42 mm)
const EXPLODE_OFFSETS: Record<string, THREE.Vector3> = {
  casing: new THREE.Vector3(0, -0.78, 0),
  breadboard: new THREE.Vector3(0, 0.02, 0),
  arduino_nano: new THREE.Vector3(0, 0.50, 0),
  lid: new THREE.Vector3(0, 0.78, 0),
  battery_holder: new THREE.Vector3(0, 1.20, 0),
  battery_9v: new THREE.Vector3(0, 1.72, 0),
  probe_sensor: new THREE.Vector3(-0.62, -0.78, 0),
  audio_jack: new THREE.Vector3(0.76, -0.78, 0),
  led: new THREE.Vector3(0.72, -0.68, 0),
  toggle_switch: new THREE.Vector3(0, -0.78, 0.74),
};

const DEFAULT_CAM_POS = new THREE.Vector3(5.95, 3.55, 7.2);
const DEFAULT_TARGET = new THREE.Vector3(-0.52, 0.56, 0.05);

interface AnimatedNodeEntry {
  node: THREE.Object3D;
  basePos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
}

const PRINCIPLE_STEPS = [
  {
    num: '01',
    title: 'NTC Probe Sensing',
    detail: '10 kΩ, β = 3950 → A0',
    accent: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    num: '02',
    title: 'Nano V3.0 · v5.4',
    detail: 'EMA α=0.20 + Slope 0.6s',
    accent: 'bg-plasma-50 text-plasma-700 border-plasma-200',
  },
  {
    num: '03',
    title: 'Offline Talkie LPC',
    detail: 'Vocab_ID · SJ1-355 Jack',
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    num: '04',
    title: 'Spoken Audio Out',
    detail: '"34.5 °C" · 9V Standalone',
    accent: 'bg-amber-50 text-amber-800 border-amber-200',
  },
];

function StepIcon({ num }: { num: string }) {
  if (num === '01') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 3h6M10 3v5l-4.5 9a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 8V3" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="12" y1="6" x2="12" y2="15" strokeLinecap="round" />
        <circle cx="12" cy="15.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (num === '02') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 14l2-3 2 2 2-4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" strokeLinecap="round" />
      </svg>
    );
  }
  if (num === '03') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 12h3l2-5 3 10 3-7 2 2h3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" strokeLinecap="round" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
    </svg>
  );
}

export const ThermotalkersAssemblyViewer: React.FC<ThermotalkersAssemblyViewerProps> = ({
  compact = false,
  interactive = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const autoRotateRef = useRef(true);
  const isExplodedRef = useRef(true);

  const [isRotating, setIsRotating] = useState(true);
  const [isExploded, setIsExploded] = useState(true);
  const [showDiagram, setShowDiagram] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    autoRotateRef.current = isRotating;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = isRotating;
    }
  }, [isRotating]);

  useEffect(() => {
    isExplodedRef.current = isExploded;
  }, [isExploded]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 160);
    const height = Math.max(container.clientHeight, 120);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F8F7FC');

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.copy(DEFAULT_CAM_POS);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enableRotate = interactive;
    controls.enableZoom = interactive;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 14;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.85;
    controls.target.copy(DEFAULT_TARGET);
    controls.update();
    controlsRef.current = controls;

    // 3-point editorial studio lighting
    const hemi = new THREE.HemisphereLight('#FFFFFF', '#CBD5E1', 0.98);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFFFFF', 1.48);
    key.position.set(7, 10, 7);
    scene.add(key);

    const fill = new THREE.DirectionalLight('#DDD6FE', 0.68);
    fill.position.set(-7, 4, 3);
    scene.add(fill);

    const rim = new THREE.DirectionalLight('#93C5FD', 0.58);
    rim.position.set(-2, 6, -7);
    scene.add(rim);

    // Subtle ground drafting grid below the exploded casing
    const grid = new THREE.GridHelper(11, 22, '#CBD5E1', '#E5E7EB');
    grid.position.y = -1.42;
    scene.add(grid);

    const loadedRoot = new THREE.Group();
    scene.add(loadedRoot);

    const guideLinesGroup = new THREE.Group();
    scene.add(guideLinesGroup);

    const disposables: {
      geometries: Set<THREE.BufferGeometry>;
      materials: Set<THREE.Material>;
    } = {
      geometries: new Set(),
      materials: new Set(),
    };

    const guideMaterial = new THREE.LineDashedMaterial({
      color: '#7C3AED',
      dashSize: 0.08,
      gapSize: 0.06,
      transparent: true,
      opacity: 0.52,
    });
    disposables.materials.add(guideMaterial);

    const animatedNodes: AnimatedNodeEntry[] = [];
    let currentExplodeT = isExplodedRef.current ? 1.0 : 0.0;

    const addGuideLine = (a: THREE.Vector3, b: THREE.Vector3) => {
      const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
      disposables.geometries.add(geo);
      const line = new THREE.Line(geo, guideMaterial);
      line.computeLineDistances();
      guideLinesGroup.add(line);
    };

    let cancelled = false;
    const loader = new GLTFLoader();
    loader.load(
      MODEL_PATH,
      (gltf) => {
        if (cancelled) return;
        const obj = gltf.scene;
        const nodeMap: Record<string, THREE.Object3D> = {};

        obj.traverse((child) => {
          if (child.name && EXPLODE_OFFSETS[child.name]) {
            nodeMap[child.name] = child;
          }
          if (child instanceof THREE.Mesh) {
            disposables.geometries.add(child.geometry);
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((m) => disposables.materials.add(m));
          }
        });

        loadedRoot.add(obj);

        Object.keys(EXPLODE_OFFSETS).forEach((name) => {
          const n = nodeMap[name];
          if (!n) return;
          const basePos = n.position.clone();
          const explodeOffset = EXPLODE_OFFSETS[name].clone();
          animatedNodes.push({ node: n, basePos, explodeOffset });
          n.position.copy(basePos).addScaledVector(explodeOffset, currentExplodeT);
        });

        const explodedCenterOf = (name: string): THREE.Vector3 | null => {
          const n = nodeMap[name];
          if (!n) return null;
          n.updateMatrixWorld(true);
          const b = new THREE.Box3().setFromObject(n);
          return b.getCenter(new THREE.Vector3());
        };

        animatedNodes.forEach(({ node, basePos, explodeOffset }) => {
          node.position.copy(basePos).addScaledVector(explodeOffset, 1.0);
        });

        const cCasing = explodedCenterOf('casing');
        const cBat = explodedCenterOf('battery_9v');
        const cProbe = explodedCenterOf('probe_sensor');
        const cJack = explodedCenterOf('audio_jack');
        const cLed = explodedCenterOf('led');
        const cSwitch = explodedCenterOf('toggle_switch');

        if (cCasing && cBat) {
          addGuideLine(new THREE.Vector3(0, cCasing.y + 0.1, 0), new THREE.Vector3(0, cBat.y - 0.12, 0));
        }
        if (cProbe) {
          addGuideLine(
            new THREE.Vector3(-2.34, cProbe.y, cProbe.z),
            new THREE.Vector3(cProbe.x + 0.56, cProbe.y, cProbe.z)
          );
        }
        if (cJack) {
          addGuideLine(
            new THREE.Vector3(1.16, cJack.y, cJack.z),
            new THREE.Vector3(cJack.x - 0.21, cJack.y, cJack.z)
          );
        }
        if (cLed) {
          addGuideLine(
            new THREE.Vector3(1.16, cLed.y, cLed.z),
            new THREE.Vector3(cLed.x - 0.13, cLed.y, cLed.z)
          );
        }
        if (cSwitch) {
          addGuideLine(
            new THREE.Vector3(cSwitch.x, cSwitch.y, 0.77),
            new THREE.Vector3(cSwitch.x, cSwitch.y, cSwitch.z - 0.42)
          );
        }

        animatedNodes.forEach(({ node, basePos, explodeOffset }) => {
          node.position.copy(basePos).addScaledVector(explodeOffset, currentExplodeT);
        });

        setLoading(false);
      },
      undefined,
      (err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Unable to load Assembly V4 mesh');
        setLoading(false);
      }
    );

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w < 20 || h < 20) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const targetT = isExplodedRef.current ? 1.0 : 0.0;
      if (Math.abs(targetT - currentExplodeT) > 0.001) {
        currentExplodeT += (targetT - currentExplodeT) * 0.12;
        animatedNodes.forEach(({ node, basePos, explodeOffset }) => {
          node.position.copy(basePos).addScaledVector(explodeOffset, currentExplodeT);
        });
      } else if (currentExplodeT !== targetT) {
        currentExplodeT = targetT;
        animatedNodes.forEach(({ node, basePos, explodeOffset }) => {
          node.position.copy(basePos).addScaledVector(explodeOffset, currentExplodeT);
        });
      }
      guideMaterial.opacity = 0.52 * currentExplodeT;
      guideLinesGroup.visible = currentExplodeT > 0.02;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive]);

  const handleReset = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.copy(DEFAULT_CAM_POS);
      controlsRef.current.target.copy(DEFAULT_TARGET);
      controlsRef.current.update();
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-white ${
        compact
          ? 'h-full'
          : 'rounded-sm border border-journal-rule bg-[#F8F7FC] shadow-card aspect-[16/10]'
      } ${className}`}
    >
      {/* Full-Stage Working Principle Diagram Overlay */}
      {showDiagram && (
        <div className="absolute inset-0 z-20 flex flex-col bg-white">
          <img
            src={PRINCIPLE_SVG}
            alt="Thermotalkers four-stage working principle graphical illustration"
            className="h-full w-full object-contain p-2 sm:p-3 bg-white"
          />
          <div className="pointer-events-none absolute left-3 top-3">
            <span className="rounded-sm border border-plasma-200/80 bg-white/95 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-plasma-800 shadow-sm backdrop-blur-sm">
              Working Principle · Thermotalkers
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowDiagram(false)}
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-sm border border-plasma-700 bg-plasma-700 px-2.5 py-1 font-mono text-[10px] font-semibold text-white shadow-sm transition-colors hover:bg-plasma-800"
          >
            <Layers className="h-3 w-3" aria-hidden="true" />
            <span>3D CAD</span>
          </button>
        </div>
      )}

      {/* Side-by-Side Split: Left Working Principle Flow + Right Live 3D CAD (kept mounted to preserve WebGL!) */}
      <div className={`flex h-full w-full ${showDiagram ? 'invisible pointer-events-none' : ''}`}>
        {/* Left: Compact 4-Stage Working Principle Panel */}
        <aside
          aria-label="Thermotalkers working principle summary"
          className="hidden sm:flex sm:w-[216px] lg:w-[228px] shrink-0 flex-col justify-between border-r border-journal-rule bg-white px-3 pt-3 pb-12"
        >
          <div className="flex items-center justify-between gap-1.5 border-b border-journal-rule/70 pb-2">
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-plasma-700">
              Working Principle
            </span>
            <button
              type="button"
              onClick={() => setShowDiagram(true)}
              className="inline-flex items-center gap-0.5 rounded-sm border border-plasma-200 bg-plasma-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-plasma-700 transition-colors hover:bg-plasma-100"
              title="Open full-stage working principle diagram"
            >
              <span>Full</span>
              <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-1 py-2">
            {PRINCIPLE_STEPS.map((step, i) => (
              <React.Fragment key={step.num}>
                <div className="flex items-center gap-2 rounded-sm border border-journal-rule/80 bg-journal-paper/65 px-2 py-1.5">
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border ${step.accent}`}
                  >
                    <StepIcon num={step.num} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="font-mono text-[9px] font-bold text-plasma-700/80 tabular-nums">
                        {step.num}
                      </span>
                      <span className="truncate text-[11px] font-semibold leading-tight text-journal-ink">
                        {step.title}
                      </span>
                    </div>
                    <p className="truncate font-mono text-[9px] leading-tight text-journal-muted mt-0.5">
                      {step.detail}
                    </p>
                  </div>
                </div>
                {i < PRINCIPLE_STEPS.length - 1 && (
                  <div className="flex justify-center" aria-hidden="true">
                    <svg viewBox="0 0 12 10" className="h-2.5 w-3 text-plasma-600" fill="currentColor">
                      <path d="M5.2 0h1.6v5.2l2.6-2.4 1.1 1.1L6 8.6 1.5 3.9l1.1-1.1 2.6 2.4z" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[9px] text-journal-muted border-t border-journal-rule/70 pt-1.5">
            <span>Offline LPC</span>
            <span className="font-semibold text-emerald-700">Zero Internet</span>
          </div>
        </aside>

        {/* Right: Live Exploded 3D Assembly V4 Canvas */}
        <div className="relative h-full min-w-0 flex-1 bg-[#F8F7FC]">
          <div
            ref={containerRef}
            className={`h-full w-full ${interactive ? 'cursor-grab active:cursor-grabbing' : ''}`}
          />

          {/* Top-left CAD mode label */}
          <div className="pointer-events-none absolute left-2.5 top-2.5 flex items-center gap-1.5">
            <span className="rounded-sm border border-plasma-200/80 bg-white/90 px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-plasma-800 backdrop-blur-sm shadow-sm">
              {isExploded ? 'Exploded CAD' : 'Assembled CAD'}
            </span>
          </div>

          {/* Top-right interactive controls */}
          {interactive && (
            <div className="absolute right-2.5 top-2.5 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowDiagram(true)}
                aria-label="Show full working principle illustration"
                className="inline-flex items-center gap-1 rounded-sm border border-journal-rule bg-white/90 px-1.5 py-1 font-mono text-[9.5px] font-medium text-journal-ink shadow-sm backdrop-blur-sm transition-colors hover:border-plasma-300 hover:text-plasma-700"
              >
                <Workflow className="h-3 w-3" aria-hidden="true" />
                <span>Principle</span>
              </button>
              <button
                type="button"
                onClick={() => setIsExploded((v) => !v)}
                aria-label={isExploded ? 'Switch to assembled view' : 'Switch to exploded view'}
                className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-1 font-mono text-[9.5px] font-semibold shadow-sm backdrop-blur-sm transition-colors ${
                  isExploded
                    ? 'border-plasma-700 bg-plasma-700 text-white hover:bg-plasma-800'
                    : 'border-journal-rule bg-white/90 text-journal-ink hover:border-plasma-300 hover:text-plasma-700'
                }`}
              >
                <Layers className="h-3 w-3" aria-hidden="true" />
                <span>{isExploded ? 'Exploded' : 'Assembled'}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsRotating((v) => !v)}
                aria-label={isRotating ? 'Pause rotation' : 'Resume rotation'}
                className="inline-flex items-center rounded-sm border border-journal-rule bg-white/90 px-1.5 py-1 font-mono text-[9.5px] font-medium text-journal-ink shadow-sm backdrop-blur-sm transition-colors hover:border-plasma-300 hover:text-plasma-700"
              >
                {isRotating ? (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Play className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset camera view"
                className="inline-flex items-center rounded-sm border border-journal-rule bg-white/90 px-1.5 py-1 font-mono text-[9.5px] font-medium text-journal-ink shadow-sm backdrop-blur-sm transition-colors hover:border-plasma-300 hover:text-plasma-700"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Bottom-right direct Onshape link */}
          <a
            href={ONSHAPE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-sm border border-journal-rule bg-white/90 px-2 py-1 font-mono text-[9.5px] font-medium text-journal-ink shadow-sm backdrop-blur-sm transition-colors hover:border-plasma-400 hover:text-plasma-700"
          >
            <span>Onshape CAD</span>
            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
          </a>

          {/* Loading overlay */}
          {loading && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#F8F7FC]/85 backdrop-blur-[1px]">
              <div className="flex items-center gap-2 rounded-sm border border-journal-rule bg-white px-3 py-2 font-mono text-[11px] text-journal-muted shadow-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-plasma-600" />
                <span>Loading Assembly V4…</span>
              </div>
            </div>
          )}

          {/* Error fallback */}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F8F7FC] p-6 text-center">
              <p className="font-mono text-[11px] font-medium text-journal-ink">
                Interactive 3D preview unavailable
              </p>
              <p className="mt-1 text-[12px] text-journal-muted">{error}</p>
              <a
                href={ONSHAPE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-plasma-700 hover:underline"
              >
                <span>Open Assembly V4 in Onshape</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
