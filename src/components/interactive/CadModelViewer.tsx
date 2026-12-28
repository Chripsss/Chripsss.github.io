import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RotateCcw, Pause, Play, Box, UploadCloud } from 'lucide-react';

export interface CadModelViewerProps {
  /** Optional path to a `.glb` / `.gltf` file inside `public/models/` (e.g. `./models/my-assembly.glb`). */
  modelUrl?: string;
  /** Title displayed in the viewer header. */
  title?: string;
  /** Optional secondary subtitle. */
  subtitle?: string;
  className?: string;
}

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

/** Builds a detailed procedural RF Sputtering Substrate Holder & Sample Clamp Assembly. */
function buildProceduralSubstrateHolder(): {
  root: THREE.Group;
  edgeGroup: THREE.Group;
} {
  const root = new THREE.Group();
  const edgeGroup = new THREE.Group();

  const matFlange = new THREE.MeshStandardMaterial({
    color: '#475569',
    metalness: 0.72,
    roughness: 0.28,
  });
  const matSteel = new THREE.MeshStandardMaterial({
    color: '#CBD5E1',
    metalness: 0.85,
    roughness: 0.22,
  });
  const matCeramic = new THREE.MeshStandardMaterial({
    color: '#F1EFEA',
    metalness: 0.05,
    roughness: 0.65,
  });
  const matCopper = new THREE.MeshStandardMaterial({
    color: '#B47A45',
    metalness: 0.82,
    roughness: 0.26,
  });
  const matWafer = new THREE.MeshStandardMaterial({
    color: '#1E1B2E',
    metalness: 0.65,
    roughness: 0.14,
  });
  const matPlasmaRing = new THREE.MeshStandardMaterial({
    color: '#7C3AED',
    emissive: '#6D28D9',
    emissiveIntensity: 0.55,
    metalness: 0.35,
    roughness: 0.25,
  });
  const matClamp = new THREE.MeshStandardMaterial({
    color: '#334155',
    metalness: 0.78,
    roughness: 0.3,
  });
  const edgeMat = new THREE.LineBasicMaterial({
    color: '#1E202C',
    transparent: true,
    opacity: 0.55,
  });

  const addPart = (mesh: THREE.Mesh, threshold = 24) => {
    root.add(mesh);
    addCadEdges(mesh, edgeGroup, edgeMat, threshold);
  };

  // 1. Machined anodized lower base flange
  const baseFlange = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.35, 0.52, 48), matFlange);
  baseFlange.position.y = 0.26;
  addPart(baseFlange, 28);

  // 2. Stepped mid pedestal
  const midFlange = new THREE.Mesh(new THREE.CylinderGeometry(3.35, 3.45, 0.42, 48), matFlange);
  midFlange.position.y = 0.73;
  addPart(midFlange, 28);

  // 3. Radial mounting bolt ring (12 socket-head screws)
  const boltGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.18, 6);
  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI * 2) / 12;
    const bolt = new THREE.Mesh(boltGeo, matSteel);
    bolt.position.set(Math.cos(angle) * 3.82, 0.6, Math.sin(angle) * 3.82);
    addPart(bolt, 20);
  }

  // 4. Macor / alumina ceramic RF insulator collar
  const ceramicCollar = new THREE.Mesh(new THREE.CylinderGeometry(2.95, 3.05, 0.34, 48), matCeramic);
  ceramicCollar.position.y = 1.11;
  addPart(ceramicCollar, 28);

  // 5. Copper RF backing plate
  const copperPlate = new THREE.Mesh(new THREE.CylinderGeometry(2.72, 2.72, 0.18, 48), matCopper);
  copperPlate.position.y = 1.37;
  addPart(copperPlate, 28);

  // 6. Subtle RF plasma-purple glow accent ring around the chuck perimeter
  const glowRing = new THREE.Mesh(new THREE.TorusGeometry(2.74, 0.045, 12, 72), matPlasmaRing);
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.y = 1.46;
  root.add(glowRing);

  // 7. Square sapphire / quartz substrate seat (10 x 10 mm scaled schematic)
  const substrate = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.14, 2.65), matWafer);
  substrate.position.y = 1.53;
  addPart(substrate, 15);

  // Thin deposited Ta:TiO2 film layer shimmer on top of substrate
  const filmMat = new THREE.MeshPhysicalMaterial({
    color: '#A78BFA',
    metalness: 0.25,
    roughness: 0.15,
    transparent: true,
    opacity: 0.34,
  });
  const filmLayer = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.03, 2.38), filmMat);
  filmLayer.position.y = 1.615;
  root.add(filmLayer);

  // 8. 4 spring-loaded corner sample clamps
  const clampAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  clampAngles.forEach((angle) => {
    const rOuter = 2.02;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.28), matClamp);
    arm.position.set(Math.cos(angle) * rOuter, 1.65, Math.sin(angle) * rOuter);
    arm.rotation.y = -angle;
    addPart(arm, 15);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.36, 12), matSteel);
    post.position.set(Math.cos(angle) * 2.38, 1.54, Math.sin(angle) * 2.38);
    addPart(post, 25);

    const screwCap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 14), matSteel);
    screwCap.position.set(Math.cos(angle) * 2.38, 1.76, Math.sin(angle) * 2.38);
    addPart(screwCap, 25);
  });

  // 9. Two precision stainless alignment dowel pins
  [0, Math.PI].forEach((angle) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.45, 16), matSteel);
    pin.position.set(Math.cos(angle) * 3.18, 1.04, Math.sin(angle) * 3.18);
    addPart(pin, 25);
  });

  // 10. Lower RF shaft stem underneath flange
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.75, 32), matCopper);
  stem.position.y = -0.375;
  addPart(stem, 28);

  return { root, edgeGroup };
}

export const CadModelViewer: React.FC<CadModelViewerProps> = ({
  modelUrl,
  title = 'RF Sputtering Substrate Holder & Sample Clamp',
  subtitle = 'Procedural CAD Sandbox · Ready for .glb assemblies in public/models/',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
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
  const autoRotateRef = useRef(autoRotate);
  const showEdgesRef = useRef(showEdges);

  autoRotateRef.current = autoRotate;
  showEdgesRef.current = showEdges;

  const handleResetView = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(8.2, 5.8, 8.6);
      controlsRef.current.target.set(0, 0.75, 0);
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
    camera.position.set(8.2, 5.8, 8.6);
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
    controls.target.set(0, 0.75, 0);
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.9;
    controls.minDistance = 4.5;
    controls.maxDistance = 26;
    controlsRef.current = controls;

    // Subtle CAD grid plane
    const grid = new THREE.GridHelper(16, 16, '#DDD6FE', '#E5E3EC');
    grid.position.y = -0.76;
    scene.add(grid);

    // Three-point CAD studio lighting
    scene.add(new THREE.HemisphereLight('#FFFFFF', '#E2E8F0', 1.25));
    const key = new THREE.DirectionalLight('#FFFFFF', 1.5);
    key.position.set(10, 14, 10);
    scene.add(key);
    const fill = new THREE.DirectionalLight('#DDD6FE', 0.65);
    fill.position.set(-10, 6, -10);
    scene.add(fill);

    const assemblyHolder = new THREE.Group();
    scene.add(assemblyHolder);

    const edgeContainer = new THREE.Group();
    edgeContainer.visible = showEdgesRef.current;
    scene.add(edgeContainer);
    edgeGroupRef.current = edgeContainer;

    const mountProcedural = () => {
      const { root, edgeGroup } = buildProceduralSubstrateHolder();
      assemblyHolder.add(root);
      edgeContainer.add(edgeGroup);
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
          const scale = 6.2 / maxDim;
          loadedScene.scale.setScalar(scale);
          loadedScene.position.sub(center.multiplyScalar(scale));
          loadedScene.position.y += (size.y * scale) * 0.25;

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

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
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
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (mat) {
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      renderer.dispose();
    };
  }, [modelUrl]);

  useEffect(() => {
    if (edgeGroupRef.current) {
      edgeGroupRef.current.visible = showEdges;
    }
    // Also toggle edges attached to GLTF sub-meshes
    edgeGroupRef.current?.parent?.traverse((obj) => {
      if (obj.userData?.isCadEdge) {
        obj.visible = showEdges;
      }
    });
  }, [showEdges]);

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
              {loadStatus === 'loaded' ? 'GLB Asset Loaded' : 'Procedural Assembly'}
            </span>
          </div>
          <h4 className="font-serif text-base font-semibold text-[#111118] leading-tight mt-0.5">
            {title}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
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
      <div className="relative h-[340px] sm:h-[380px] w-full bg-[#FAF9FC]">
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

        <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-[#E5E3EC] bg-white/90 backdrop-blur-sm px-2.5 py-1.5 flex items-center gap-1.5 text-[10px] font-mono text-[#475569]">
          <UploadCloud className="w-3.5 h-3.5 text-[#6D28D9]" />
          <span>Extensible slot · drop `.glb` files in `public/models/`</span>
        </div>
      </div>

      {/* Caption footer */}
      <div className="px-4 py-2.5 border-t border-[#E5E3EC] bg-[#FAF9FC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
        <span>{subtitle}</span>
        {loadStatus === 'error' && (
          <span className="font-mono text-[11px] text-amber-700">
            Fallback active ({loadMessage})
          </span>
        )}
      </div>
    </div>
  );
};
