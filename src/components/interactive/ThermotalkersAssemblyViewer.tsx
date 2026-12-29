import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ExternalLink, Pause, Play, RotateCcw } from 'lucide-react';

export interface ThermotalkersAssemblyViewerProps {
  compact?: boolean;
  interactive?: boolean;
  className?: string;
}

const ONSHAPE_URL =
  'https://cad.onshape.com/documents/8980ee64fae7dcde96c3e1ee/w/b0fc9457772dae52b31b9e12/e/db6b0db92af0a8c1e0c79672';

const MODEL_PATH = './models/thermotalkers-assembly-v4.glb';

export const ThermotalkersAssemblyViewer: React.FC<ThermotalkersAssemblyViewerProps> = ({
  compact = false,
  interactive = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const autoRotateRef = useRef(true);

  const [isRotating, setIsRotating] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    autoRotateRef.current = isRotating;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = isRotating;
    }
  }, [isRotating]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 160);
    const height = Math.max(container.clientHeight, 120);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F8F7FC');

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(4.1, 2.85, 4.9);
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
    controls.minDistance = 2.4;
    controls.maxDistance = 12;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.85;
    controls.target.set(0, 0.05, 0);
    controls.update();
    controlsRef.current = controls;

    // 3-point editorial studio lighting
    const hemi = new THREE.HemisphereLight('#FFFFFF', '#CBD5E1', 0.95);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFFFFF', 1.45);
    key.position.set(6, 9, 7);
    scene.add(key);

    const fill = new THREE.DirectionalLight('#DDD6FE', 0.65);
    fill.position.set(-7, 4, 3);
    scene.add(fill);

    const rim = new THREE.DirectionalLight('#93C5FD', 0.55);
    rim.position.set(-2, 5, -7);
    scene.add(rim);

    // Subtle ground drafting grid
    const grid = new THREE.GridHelper(9, 18, '#CBD5E1', '#E5E7EB');
    grid.position.y = -1.35;
    scene.add(grid);

    const loadedRoot = new THREE.Group();
    scene.add(loadedRoot);

    const disposables: { geometries: Set<THREE.BufferGeometry>; materials: Set<THREE.Material> } = {
      geometries: new Set(),
      materials: new Set(),
    };

    let cancelled = false;
    const loader = new GLTFLoader();
    loader.load(
      MODEL_PATH,
      (gltf) => {
        if (cancelled) return;
        const obj = gltf.scene;
        obj.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            disposables.geometries.add(child.geometry);
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((m) => disposables.materials.add(m));
          }
        });

        // Re-center vertically onto drafting grid
        const box = new THREE.Box3().setFromObject(obj);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        obj.position.sub(center);
        const maxExtent = Math.max(size.x, size.y, size.z, 0.001);
        const scale = 3.85 / maxExtent;
        obj.scale.setScalar(scale);

        const scaledBox = new THREE.Box3().setFromObject(obj);
        grid.position.y = scaledBox.min.y - 0.14;
        controls.target.set(0, scaledBox.getCenter(new THREE.Vector3()).y, 0);
        controls.update();

        loadedRoot.add(obj);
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
      cameraRef.current.position.set(4.1, 2.85, 4.9);
      controlsRef.current.target.set(0, 0.05, 0);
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

      {/* Top-left subtle CAD label */}
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
        <span className="rounded-sm border border-plasma-200/80 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-plasma-800 backdrop-blur-sm shadow-sm">
          3D CAD · Assembly V4
        </span>
      </div>

      {/* Top-right compact interactive controls */}
      {interactive && (
        <div className="absolute right-3 top-3 flex items-center gap-1.5">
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
