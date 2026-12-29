import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ExternalLink, Layers, Pause, Play, RotateCcw } from 'lucide-react';

export interface ThermotalkersAssemblyViewerProps {
  compact?: boolean;
  interactive?: boolean;
  className?: string;
}

const ONSHAPE_URL =
  'https://cad.onshape.com/documents/8980ee64fae7dcde96c3e1ee/w/b0fc9457772dae52b31b9e12/e/db6b0db92af0a8c1e0c79672';

const MODEL_PATH = './models/thermotalkers-assembly-v4.glb?v=2';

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

const DEFAULT_CAM_POS = new THREE.Vector3(6.1, 3.65, 7.35);
const DEFAULT_TARGET = new THREE.Vector3(-0.55, 0.62, 0.05);

interface AnimatedNodeEntry {
  node: THREE.Object3D;
  basePos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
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

        // Register all animated component nodes & apply initial exploded positions
        Object.keys(EXPLODE_OFFSETS).forEach((name) => {
          const n = nodeMap[name];
          if (!n) return;
          const basePos = n.position.clone();
          const explodeOffset = EXPLODE_OFFSETS[name].clone();
          animatedNodes.push({ node: n, basePos, explodeOffset });
          n.position.copy(basePos).addScaledVector(explodeOffset, currentExplodeT);
        });

        // Compute exploded guide lines strictly from actual aligned node positions
        const explodedCenterOf = (name: string): THREE.Vector3 | null => {
          const n = nodeMap[name];
          if (!n) return null;
          n.updateMatrixWorld(true);
          const b = new THREE.Box3().setFromObject(n);
          return b.getCenter(new THREE.Vector3());
        };

        // Temporarily ensure nodes are at exploded pose to capture guide endpoints
        animatedNodes.forEach(({ node, basePos, explodeOffset }) => {
          node.position.copy(basePos).addScaledVector(explodeOffset, 1.0);
        });

        const cCasing = explodedCenterOf('casing');
        const cBat = explodedCenterOf('battery_9v');
        const cProbe = explodedCenterOf('probe_sensor');
        const cJack = explodedCenterOf('audio_jack');
        const cLed = explodedCenterOf('led');
        const cSwitch = explodedCenterOf('toggle_switch');

        // Also update vertical guide height from actual battery_9v
        // Vertical stack centerline (x = 0, z = 0)
        if (cCasing && cBat) {
          addGuideLine(new THREE.Vector3(0, cCasing.y + 0.1, 0), new THREE.Vector3(0, cBat.y - 0.12, 0));
        }
        // Axial -X probe guide
        if (cProbe) {
          addGuideLine(
            new THREE.Vector3(-2.34, cProbe.y, cProbe.z),
            new THREE.Vector3(cProbe.x + 0.56, cProbe.y, cProbe.z)
          );
        }
        // Axial +X audio jack guide
        if (cJack) {
          addGuideLine(
            new THREE.Vector3(1.16, cJack.y, cJack.z),
            new THREE.Vector3(cJack.x - 0.21, cJack.y, cJack.z)
          );
        }
        // Axial +X LED guide
        if (cLed) {
          addGuideLine(
            new THREE.Vector3(1.16, cLed.y, cLed.z),
            new THREE.Vector3(cLed.x - 0.13, cLed.y, cLed.z)
          );
        }
        // Axial +Z toggle switch guide
        if (cSwitch) {
          addGuideLine(
            new THREE.Vector3(cSwitch.x, cSwitch.y, 0.77),
            new THREE.Vector3(cSwitch.x, cSwitch.y, cSwitch.z - 0.42)
          );
        }

        // Restore current state pose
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
      const w = Math.max(container.clientWidth, 160);
      const h = Math.max(container.clientHeight, 120);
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
      className={`relative w-full overflow-hidden ${
        compact
          ? 'h-full'
          : 'rounded-sm border border-journal-rule bg-[#F8F7FC] shadow-card aspect-[16/10]'
      } ${className}`}
    >
      <div
        ref={containerRef}
        className={`h-full w-full ${interactive ? 'cursor-grab active:cursor-grabbing' : ''}`}
      />

      {/* Top-left CAD mode label */}
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
        <span className="rounded-sm border border-plasma-200/80 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-plasma-800 backdrop-blur-sm shadow-sm">
          {isExploded ? '3D CAD · Exploded Assembly V4' : '3D CAD · Assembled V4'}
        </span>
      </div>

      {/* Top-right interactive controls */}
      {interactive && (
        <div className="absolute right-3 top-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsExploded((v) => !v)}
            aria-label={isExploded ? 'Switch to assembled view' : 'Switch to exploded view'}
            className={`inline-flex items-center gap-1 rounded-sm border px-2 py-1 font-mono text-[10px] font-semibold shadow-sm backdrop-blur-sm transition-colors ${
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
            className="inline-flex items-center gap-1 rounded-sm border border-journal-rule bg-white/90 px-2 py-1 font-mono text-[10px] font-medium text-journal-ink shadow-sm backdrop-blur-sm transition-colors hover:border-plasma-300 hover:text-plasma-700"
          >
            {isRotating ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Spin</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset camera view"
            className="inline-flex items-center gap-1 rounded-sm border border-journal-rule bg-white/90 px-2 py-1 font-mono text-[10px] font-medium text-journal-ink shadow-sm backdrop-blur-sm transition-colors hover:border-plasma-300 hover:text-plasma-700"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      )}

      {/* Bottom-right direct Onshape link */}
      <a
        href={ONSHAPE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-sm border border-journal-rule bg-white/90 px-2 py-1 font-mono text-[10px] font-medium text-journal-ink shadow-sm backdrop-blur-sm transition-colors hover:border-plasma-400 hover:text-plasma-700"
      >
        <span>Onshape CAD</span>
        <ExternalLink className="h-3 w-3" aria-hidden="true" />
      </a>

      {/* Loading overlay */}
      {loading && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#F8F7FC]/85 backdrop-blur-[1px]">
          <div className="flex items-center gap-2 rounded-sm border border-journal-rule bg-white px-3 py-2 font-mono text-[11px] text-journal-muted shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-plasma-600" />
            <span>Loading Assembly V4 mesh…</span>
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
  );
};
