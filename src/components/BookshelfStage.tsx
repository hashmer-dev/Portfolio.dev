import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PROJECT_SCROLLS } from '../data/projectScrollsData';
import { buildLibraryScene, InteractiveTargetMeta } from '../lib/libraryModels';
import { createRadialGlowTexture } from '../lib/libraryTextures';
import {
  ChevronDownIcon,
  ClockTimeIcon,
  FountainPenIcon,
  QuillFeatherIcon,
  ScrollRollIcon,
  SparkleSigilIcon,
} from './Icons';

export type BookId = 'portfolio' | 'your-words' | 'diary' | 'world-time' | 'scrolls';

interface BookshelfStageProps {
  pullingBook: BookId | null;
  pullingScrollIndex?: number | null;
  onPickPortfolio: () => void;
  onPickYourWords: () => void;
  onPickDiary: () => void;
  onPickWorldTime: () => void;
  onPickScroll: (scrollIndex: number) => void;
}

const _pointer = new THREE.Vector2();
const _targetPos = new THREE.Vector3();
const _targetRot = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return true;
    const ext = probe.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
    const gpu = String(probe.getParameter(param));
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const BookshelfStage: React.FC<BookshelfStageProps> = ({
  pullingBook,
  pullingScrollIndex = null,
  onPickPortfolio,
  onPickYourWords,
  onPickDiary,
  onPickWorldTime,
  onPickScroll,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<{ label: string; subtitle: string } | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);

  const callbacksRef = useRef({
    onPickPortfolio,
    onPickYourWords,
    onPickDiary,
    onPickWorldTime,
    onPickScroll,
  });
  callbacksRef.current = {
    onPickPortfolio,
    onPickYourWords,
    onPickDiary,
    onPickWorldTime,
    onPickScroll,
  };

  const pullingRef = useRef<{ book: BookId | null; scrollIndex: number | null }>({
    book: pullingBook,
    scrollIndex: pullingScrollIndex,
  });
  pullingRef.current = {
    book: pullingBook,
    scrollIndex: pullingScrollIndex,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const aspect = width / height;
    const isCoarseMobile =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xefe3ce);
    scene.fog = new THREE.FogExp2(0xefe3ce, 0.028);

    const computeCameraSetup = (asp: number) => {
      const isNarrow = asp < 0.85;
      const fov = isNarrow ? 50 : 42;
      const distance = isNarrow
        ? Math.min(13.2, Math.max(8.4, 5.2 / Math.max(asp, 0.42)))
        : Math.min(10.6, Math.max(7.9, 9.2 / Math.min(asp, 1.85)));
      const targetY = isNarrow ? 2.42 : 2.68;
      const camY = isNarrow ? 2.95 : 3.2;
      return { fov, distance, targetY, camY };
    };

    const initial = computeCameraSetup(aspect);
    const camera = new THREE.PerspectiveCamera(initial.fov, aspect, 0.1, 80);
    camera.position.set(0, initial.camY, initial.distance);

    const targetPixelRatio = isSoftwareGl
      ? 1
      : isCoarseMobile
        ? Math.min(window.devicePixelRatio, 1.25)
        : Math.min(window.devicePixelRatio, 1.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(targetPixelRatio);
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    // Bake static shadows once at mount so phones never re-render the shadow pass every frame
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    container.appendChild(renderer.domElement);

    // Studio environment map for rich brass & wood specular reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Lean 2-light warm sunlit library rig (fast on mobile GPUs)
    const hemiLight = new THREE.HemisphereLight(0xfef9c3, 0x9a6b32, 1.15);
    hemiLight.position.set(0, 14, 4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.75);
    keyLight.position.set(6.5, 9.5, 7.5);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      const shadowSize = isCoarseMobile ? 512 : 1024;
      keyLight.shadow.mapSize.set(shadowSize, shadowSize);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 26;
      keyLight.shadow.camera.left = -7;
      keyLight.shadow.camera.right = 7;
      keyLight.shadow.camera.top = 7.5;
      keyLight.shadow.camera.bottom = -1.5;
      keyLight.shadow.bias = -0.0006;
      keyLight.shadow.normalBias = 0.025;
    }
    scene.add(keyLight);

    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), isCoarseMobile ? 2 : 4);
    const libraryAssets = buildLibraryScene(scene, maxAniso);

    // Floating sunlit dust motes (transform-only animation — zero GPU buffer re-uploads)
    const moteCount = isCoarseMobile ? 32 : 52;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 9.5;
      motePositions[i * 3 + 1] = 0.9 + Math.random() * 5.2;
      motePositions[i * 3 + 2] = -0.6 + Math.random() * 3.4;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteTex = createRadialGlowTexture();
    const moteMat = new THREE.PointsMaterial({
      size: 0.14,
      map: moteTex,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustMotes = new THREE.Points(moteGeo, moteMat);
    scene.add(dustMotes);

    // Gentle constrained OrbitControls so user can inspect the 3D library dynamically
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 5.4;
    controls.maxDistance = 14.5;
    controls.minAzimuthAngle = -0.62;
    controls.maxAzimuthAngle = 0.62;
    controls.minPolarAngle = 1.05;
    controls.maxPolarAngle = 1.62;
    controls.target.set(0, initial.targetY, -0.85);
    controls.update();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting setup restricted strictly to Layer 1 proxy hit boxes
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const hitMeshes = libraryAssets.interactives.map((item) => item.hitMesh);
    let hoveredMeta: InteractiveTargetMeta | null = null;
    let lastRaycastTime = 0;
    let downX = 0;
    let downY = 0;
    let lastHoverLabel = '';

    const updatePointerFromEvent = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const pickAtPointer = (): InteractiveTargetMeta | null => {
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        return (hits[0].object.userData.meta as InteractiveTargetMeta) ?? null;
      }
      return null;
    };

    const triggerSelection = (meta: InteractiveTargetMeta) => {
      if (pullingRef.current.book !== null) return;
      if (meta.kind === 'scroll') {
        callbacksRef.current.onPickScroll(meta.scrollIndex ?? 0);
      } else if (meta.id === 'portfolio') {
        callbacksRef.current.onPickPortfolio();
      } else if (meta.id === 'your-words') {
        callbacksRef.current.onPickYourWords();
      } else if (meta.id === 'diary') {
        callbacksRef.current.onPickDiary();
      } else if (meta.id === 'world-time') {
        callbacksRef.current.onPickWorldTime();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || pullingRef.current.book !== null) return;
      const now = performance.now();
      if (now - lastRaycastTime < 60) return;
      lastRaycastTime = now;

      updatePointerFromEvent(event);
      const hit = pickAtPointer();
      hoveredMeta = hit;
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';

      const nextLabel = hit ? `${hit.label}|${hit.subtitle}` : '';
      if (nextLabel !== lastHoverLabel) {
        lastHoverLabel = nextLabel;
        setHoveredInfo(hit ? { label: hit.label, subtitle: hit.subtitle } : null);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      downX = event.clientX;
      downY = event.clientY;
    };

    const onPointerUp = (event: PointerEvent) => {
      const moved = Math.hypot(event.clientX - downX, event.clientY - downY);
      if (moved > 8 || pullingRef.current.book !== null) return;

      updatePointerFromEvent(event);
      const hit = pickAtPointer();
      if (hit) {
        triggerSelection(hit);
      }
    };

    const onPointerLeave = () => {
      hoveredMeta = null;
      lastHoverLabel = '';
      setHoveredInfo(null);
      renderer.domElement.style.cursor = 'grab';
    };

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const asp = w / h;
      const setup = computeCameraSetup(asp);
      const mobileNow = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
      camera.fov = setup.fov;
      camera.aspect = asp;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(
        isSoftwareGl
          ? 1
          : mobileNow
            ? Math.min(window.devicePixelRatio, 1.25)
            : Math.min(window.devicePixelRatio, 1.5)
      );
      controls.target.set(0, setup.targetY, -0.85);
      camera.position.set(0, setup.camY, setup.distance);
      controls.update();
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    // Continuous lively animation loop with software-WebGL afterDraw pacing
    let disposed = false;
    let isHidden = document.hidden;
    let frameId = 0;
    let lastTime = performance.now();
    const clockStart = lastTime;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && !disposed) {
        lastTime = performance.now();
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed || isHidden) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - clockStart) / 1000;

      // Subtle living motion: slowly spin brass globe & gently drift dust motes (zero buffer uploads)
      if (!prefersReducedMotion) {
        libraryAssets.globePivot.rotation.y = elapsed * 0.28;
        dustMotes.position.y = Math.sin(elapsed * 0.45) * 0.16;
        dustMotes.rotation.y = Math.sin(elapsed * 0.22) * 0.06;
      }

      // Smooth damped hover & click pull-out kinematics for every 3D book & scroll
      const pulling = pullingRef.current;
      libraryAssets.interactives.forEach((item) => {
        const isPullingThis =
          pulling.book !== null &&
          item.id === pulling.book &&
          (item.kind === 'book' ||
            item.scrollIndex === pulling.scrollIndex ||
            pulling.scrollIndex === null);
        const isHovered = !pulling.book && hoveredMeta === item;

        item.hoverAmount = THREE.MathUtils.damp(
          item.hoverAmount,
          isHovered ? 1 : 0,
          9,
          dt
        );

        if (isPullingThis) {
          _targetPos.set(0, item.kind === 'scroll' ? 2.5 : 2.15, 2.95);
          _targetRot.set(0, 0, 0);
          item.group.position.x = THREE.MathUtils.damp(item.group.position.x, _targetPos.x, 4.5, dt);
          item.group.position.y = THREE.MathUtils.damp(item.group.position.y, _targetPos.y, 4.5, dt);
          item.group.position.z = THREE.MathUtils.damp(item.group.position.z, _targetPos.z, 4.5, dt);
          item.group.rotation.y = THREE.MathUtils.damp(item.group.rotation.y, _targetRot.y, 5, dt);
          item.group.scale.x = THREE.MathUtils.damp(item.group.scale.x, 1.38, 4.5, dt);
          item.group.scale.y = THREE.MathUtils.damp(item.group.scale.y, 1.38, 4.5, dt);
          item.group.scale.z = THREE.MathUtils.damp(item.group.scale.z, 1.38, 4.5, dt);
        } else {
          const floatOffset = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4 + item.basePos.x) * 0.015;
          const liftY = item.hoverAmount * 0.18 + floatOffset;
          const pullZ = item.hoverAmount * 0.42;
          const tiltY = item.hoverAmount * (item.baseRot.y * -0.9);
          item.group.position.x = THREE.MathUtils.damp(item.group.position.x, item.basePos.x, 8, dt);
          item.group.position.y = THREE.MathUtils.damp(
            item.group.position.y,
            item.basePos.y + liftY,
            8,
            dt
          );
          item.group.position.z = THREE.MathUtils.damp(
            item.group.position.z,
            item.basePos.z + pullZ,
            8,
            dt
          );
          item.group.rotation.y = THREE.MathUtils.damp(
            item.group.rotation.y,
            item.baseRot.y + tiltY,
            8,
            dt
          );
          item.group.scale.x = THREE.MathUtils.damp(item.group.scale.x, 1 + item.hoverAmount * 0.06, 8, dt);
          item.group.scale.y = THREE.MathUtils.damp(item.group.scale.y, 1 + item.hoverAmount * 0.06, 8, dt);
          item.group.scale.z = THREE.MathUtils.damp(item.group.scale.z, 1 + item.hoverAmount * 0.06, 8, dt);
        }

        if (item.accentMesh) {
          const mat = item.accentMesh.material as THREE.MeshBasicMaterial;
          mat.opacity = isPullingThis ? 0 : item.hoverAmount * 0.42;
        }
      });

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      moteTex.dispose();
      envTex.dispose();
      libraryAssets.disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const isPullingAny = pullingBook !== null;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#EFE3CE] select-none">
      {/* Dedicated Isolated WebGL Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full touch-none" />

      {/* Top Safe-Area Wordmark Badge — Always 100% Visible on Every Phone Screen */}
      <div
        className={`pointer-events-none absolute top-0 inset-x-0 z-20 flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] transition-opacity duration-300 ${
          isPullingAny ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-2 max-w-[94vw] px-3.5 py-1.5 rounded-full bg-[#FFFDF5]/95 border border-[#C9963F]/80 shadow-[0_6px_18px_-6px_rgba(62,36,22,0.28)]">
          <FountainPenIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0284C7] shrink-0" />
          <span className="font-mono-stamp text-[11px] sm:text-xs font-bold text-[#2B1810] tracking-tight whitespace-nowrap truncate">
            Abdullah hashmi's portfolio
          </span>
        </div>
      </div>

      {/* Hover Tooltip Label Positioned Cleanly Above Bottom Dock */}
      {hoveredInfo && !isPullingAny && (
        <div className="pointer-events-none absolute bottom-[max(5.8rem,calc(env(safe-area-inset-bottom)+5.2rem))] left-1/2 -translate-x-1/2 z-20 px-3.5 py-1.5 rounded-lg bg-[#2B1810]/92 border border-[#E6B86A]/70 text-[#FAF3E6] shadow-lg text-center whitespace-nowrap">
          <p className="text-xs font-extrabold leading-tight">{hoveredInfo.label}</p>
          <p className="font-mono-stamp text-[10px] text-[#FDE68A] leading-tight mt-0.5">
            {hoveredInfo.subtitle} · Click to open
          </p>
        </div>
      )}

      {/* Collapsible Unified Bottom Quick-Access Dock (No backdrop-filter over WebGL) */}
      <div
        className={`fixed bottom-[max(0.85rem,calc(env(safe-area-inset-bottom)+0.45rem))] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center max-w-[min(940px,95vw)] w-full px-2 transition-opacity duration-300 ${
          isPullingAny ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          aria-expanded={!dockCollapsed}
          aria-label={dockCollapsed ? 'Show library controls' : 'Hide library controls'}
          className="mb-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-t-lg bg-[#3E2416]/95 border border-b-0 border-[#C9963F]/65 text-[#FAF3E6] font-mono-stamp text-[10px] font-semibold cursor-pointer hover:bg-[#2B1810] transition-colors"
        >
          <ChevronDownIcon
            className={`w-3 h-3 transition-transform duration-200 ${
              dockCollapsed ? 'rotate-180' : ''
            }`}
          />
          <span>{dockCollapsed ? 'Open Shelf Bar' : 'Hide Bar'}</span>
        </button>

        {!dockCollapsed && (
          <nav
            aria-label="3D Library Collection"
            className="w-full rounded-2xl bg-[#FFFDF5]/95 border border-[#C9963F]/80 shadow-[0_14px_30px_-8px_rgba(43,23,12,0.34)] p-1.5 sm:p-2 overflow-x-auto no-scrollbar"
          >
            <div className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 min-w-max mx-auto">
              <button
                type="button"
                onClick={onPickPortfolio}
                disabled={isPullingAny}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#E0F2FE] hover:bg-[#BAE6FD] border border-[#0284C7]/60 text-[#0F172A] text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
              >
                <FountainPenIcon className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                <span>Portfolio</span>
              </button>

              <button
                type="button"
                onClick={onPickYourWords}
                disabled={isPullingAny}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#FEF9C3] hover:bg-[#FEF08A] border border-[#D97706]/60 text-[#0F172A] text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
              >
                <SparkleSigilIcon className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                <span>Your Words</span>
              </button>

              <button
                type="button"
                onClick={onPickDiary}
                disabled={isPullingAny}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#EFE0C1] hover:bg-[#E2C899] border border-[#7C4D25]/65 text-[#2B1810] text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
              >
                <QuillFeatherIcon className="w-3.5 h-3.5 text-[#6B3A1B] shrink-0" />
                <span>Magic Diary</span>
              </button>

              <button
                type="button"
                onClick={onPickWorldTime}
                disabled={isPullingAny}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#CCFBF1] hover:bg-[#99F6E4] border border-[#0F766E]/60 text-[#0F172A] text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
              >
                <ClockTimeIcon className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                <span>World Time</span>
              </button>

              <span aria-hidden="true" className="h-5 w-px bg-[#C9963F]/50 mx-0.5 shrink-0" />

              {PROJECT_SCROLLS.map((scroll, idx) => (
                <button
                  key={scroll.id}
                  type="button"
                  onClick={() => onPickScroll(idx)}
                  disabled={isPullingAny}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    scroll.status === 'coming-soon'
                      ? 'bg-[#FDE68A] hover:bg-[#FCD34D] border-[#B45309]/70 text-[#451A03]'
                      : 'bg-[#3E2416] hover:bg-[#2B1810] border-[#2B1810] text-[#FAF3E6]'
                  }`}
                >
                  <ScrollRollIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{scroll.status === 'coming-soon' ? 'Chat App' : 'Creama & Quill'}</span>
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
};
