import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PROJECT_SCROLLS } from '../data/projectScrollsData';
import { buildLibraryScene, InteractiveTargetMeta } from '../lib/libraryModels';
import {
  ChevronDownIcon,
  ClockTimeIcon,
  FountainPenIcon,
  QuillFeatherIcon,
  ScrollRollIcon,
  SnowflakeIcon,
  SparkleSigilIcon,
} from './Icons';

export type BookId = 'portfolio' | 'your-words' | 'winter' | 'diary' | 'world-time' | 'scrolls';

interface BookshelfStageProps {
  pullingBook: BookId | null;
  pullingScrollIndex?: number | null;
  returningBook?: BookId | null;
  paused?: boolean;
  onPickPortfolio: () => void;
  onPickYourWords: () => void;
  onPickWinter: () => void;
  onPickDiary: () => void;
  onPickWorldTime: () => void;
  onPickScroll: (scrollIndex: number) => void;
  onReturnComplete?: () => void;
}

const _pointer = new THREE.Vector2();
const _targetPos = new THREE.Vector3();
const _targetRot = new THREE.Vector3();

// Module-scope color constants for zero-GC lighting transitions
const _bgDay = new THREE.Color(0xefe3ce);
const _bgNight = new THREE.Color(0x0b090c);
const _hemiSkyDay = new THREE.Color(0xfef9c3);
const _hemiSkyNight = new THREE.Color(0x312e48);
const _hemiGroundDay = new THREE.Color(0x9a6b32);
const _hemiGroundNight = new THREE.Color(0x1c120b);
const _bulbDay = new THREE.Color(0xfde68a);
const _bulbNight = new THREE.Color(0xfffbeb);
const _pilotDay = new THREE.Color(0x92400e);
const _pilotNight = new THREE.Color(0xfbbf24);

function playSwitchClick(turningOff: boolean) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(turningOff ? 680 : 920, now);
    osc.frequency.exponentialRampToValueAtTime(turningOff ? 180 : 260, now + 0.045);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
    window.setTimeout(() => ctx.close().catch(() => {}), 150);
  } catch {
    // Ignore audio errors when autoplay/audio context is blocked
  }
}

function playBookSlam() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);

    // Crisp hardcover page clap burst
    const len = Math.floor(ctx.sampleRate * 0.09);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.018));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = 620;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.26, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    src.connect(flt);
    flt.connect(ng);
    ng.connect(ctx.destination);
    src.start(now);

    window.setTimeout(() => ctx.close().catch(() => {}), 300);
  } catch {
    // Ignore audio errors when blocked
  }
}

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
  returningBook = null,
  paused = false,
  onPickPortfolio,
  onPickYourWords,
  onPickWinter,
  onPickDiary,
  onPickWorldTime,
  onPickScroll,
  onReturnComplete,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const returnFlashRef = useRef<HTMLDivElement | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<{ label: string; subtitle: string; isSwitch?: boolean } | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [lightsOff, setLightsOff] = useState<boolean>(false);
  const lightsOffRef = useRef<boolean>(false);
  const pausedRef = useRef<boolean>(paused);
  const wakeLoopRef = useRef<(() => void) | null>(null);
  pausedRef.current = paused;

  useEffect(() => {
    if (!paused) {
      wakeLoopRef.current?.();
    }
  }, [paused]);

  const callbacksRef = useRef({
    onPickPortfolio,
    onPickYourWords,
    onPickWinter,
    onPickDiary,
    onPickWorldTime,
    onPickScroll,
    onReturnComplete,
  });
  callbacksRef.current = {
    onPickPortfolio,
    onPickYourWords,
    onPickWinter,
    onPickDiary,
    onPickWorldTime,
    onPickScroll,
    onReturnComplete,
  };

  const pullingRef = useRef<{
    book: BookId | null;
    scrollIndex: number | null;
    returning: BookId | null;
  }>({
    book: pullingBook,
    scrollIndex: pullingScrollIndex,
    returning: returningBook,
  });
  pullingRef.current = {
    book: pullingBook,
    scrollIndex: pullingScrollIndex,
    returning: returningBook,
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
    scene.fog = new THREE.FogExp2(0xefe3ce, 0.008);

    const computeCameraSetup = (asp: number) => {
      const isNarrow = asp < 0.85;
      const fov = isNarrow ? 54 : 42;
      const distance = isNarrow
        ? Math.min(16.2, Math.max(10.0, 6.9 / Math.max(asp, 0.42)))
        : Math.min(15.2, Math.max(13.6, 14.4 / Math.min(asp, 1.75)));
      const targetY = isNarrow ? 2.65 : 2.85;
      const camY = isNarrow ? 3.2 : 3.55;
      return { fov, distance, targetY, camY };
    };

    const initial = computeCameraSetup(aspect);
    const camera = new THREE.PerspectiveCamera(initial.fov, aspect, 0.1, 80);
    camera.position.set(0, initial.camY, initial.distance);

    const targetPixelRatio = isSoftwareGl
      ? 1
      : Math.min(window.devicePixelRatio, isCoarseMobile ? 1.5 : 2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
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

    // Lean 2-light warm sunlit library rig (balanced so pastel book covers stay crisp & readable)
    const hemiLight = new THREE.HemisphereLight(0xfef9c3, 0x8b5d2b, 0.72);
    hemiLight.position.set(0, 14, 4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.12);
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

    // Banker's lamp warm golden pool light (activates when the light switch easter egg turns room lights off)
    const lampLight = new THREE.PointLight(0xffcb6b, 0, 16, 1.65);
    lampLight.position.set(-2.1, 6.05, 0.35);
    scene.add(lampLight);

    scene.environmentIntensity = 0.62;

    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), isCoarseMobile ? 4 : 8);
    const libraryAssets = buildLibraryScene(scene, maxAniso);

    // Gentle constrained OrbitControls so user can inspect the 3D library dynamically up close
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.6;
    controls.maxDistance = 17.5;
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
      if (meta.kind === 'switch') {
        const nextOff = !lightsOffRef.current;
        lightsOffRef.current = nextOff;
        setLightsOff(nextOff);
        playSwitchClick(nextOff);
        const sub = nextOff ? 'Turn lights back on' : 'Flip room lights on/off';
        meta.subtitle = sub;
        if (hoveredMeta === meta) {
          lastHoverLabel = `${meta.label}|${sub}`;
          setHoveredInfo({ label: meta.label, subtitle: sub, isSwitch: true });
        }
        return;
      }
      if (pullingRef.current.book !== null || pullingRef.current.returning !== null) return;
      if (meta.kind === 'scroll') {
        callbacksRef.current.onPickScroll(meta.scrollIndex ?? 0);
      } else if (meta.id === 'portfolio') {
        callbacksRef.current.onPickPortfolio();
      } else if (meta.id === 'your-words') {
        callbacksRef.current.onPickYourWords();
      } else if (meta.id === 'winter') {
        callbacksRef.current.onPickWinter();
      } else if (meta.id === 'diary') {
        callbacksRef.current.onPickDiary();
      } else if (meta.id === 'world-time') {
        callbacksRef.current.onPickWorldTime();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (
        event.pointerType !== 'mouse' ||
        pullingRef.current.book !== null ||
        pullingRef.current.returning !== null
      ) return;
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
        setHoveredInfo(hit ? { label: hit.label, subtitle: hit.subtitle, isSwitch: hit.kind === 'switch' } : null);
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
      camera.fov = setup.fov;
      camera.aspect = asp;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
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
    let returnAnimTime = 0;
    let returnSlamPlayed = false;
    let returnDoneFired = false;
    let activeReturningId: BookId | null = null;
    let lastBaseCamPos: THREE.Vector3 | null = null;

    let loopRunning = false;
    const wakeLoop = () => {
      if (disposed || isHidden || pausedRef.current || loopRunning) return;
      lastTime = performance.now();
      tick();
    };
    wakeLoopRef.current = wakeLoop;

    const onVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && !disposed && !pausedRef.current) {
        wakeLoop();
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
      if (disposed || isHidden || pausedRef.current) {
        loopRunning = false;
        return;
      }
      loopRunning = true;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - clockStart) / 1000;

      // Subtle living motion: slowly spin brass globe
      if (!prefersReducedMotion) {
        libraryAssets.globePivot.rotation.y = elapsed * 0.28;
      }

      // Smoothly transition between crisp sunlit library & cozy dark lamplit study
      const isOff = lightsOffRef.current;
      const colorBlend = 1 - Math.exp(-5.5 * dt);
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(isOff ? _bgNight : _bgDay, colorBlend);
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(isOff ? _bgNight : _bgDay, colorBlend);
        scene.fog.density = THREE.MathUtils.damp(scene.fog.density, isOff ? 0.036 : 0.008, 5.5, dt);
      }
      scene.environmentIntensity = THREE.MathUtils.damp(
        scene.environmentIntensity,
        isOff ? 0.08 : 0.62,
        6,
        dt
      );
      hemiLight.color.lerp(isOff ? _hemiSkyNight : _hemiSkyDay, colorBlend);
      hemiLight.groundColor.lerp(isOff ? _hemiGroundNight : _hemiGroundDay, colorBlend);
      hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, isOff ? 0.08 : 0.72, 6, dt);
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, isOff ? 0.02 : 1.12, 6, dt);
      lampLight.intensity = THREE.MathUtils.damp(lampLight.intensity, isOff ? 17.5 : 0, 6.5, dt);

      libraryAssets.switchLever.rotation.x = THREE.MathUtils.damp(
        libraryAssets.switchLever.rotation.x,
        isOff ? 0.45 : -0.45,
        14,
        dt
      );
      libraryAssets.switchPilotMat.color.lerp(isOff ? _pilotNight : _pilotDay, colorBlend);
      libraryAssets.lampShadeMat.emissiveIntensity = THREE.MathUtils.damp(
        libraryAssets.lampShadeMat.emissiveIntensity,
        isOff ? 1.4 : 0.25,
        6.5,
        dt
      );
      libraryAssets.lampBulbMat.color.lerp(isOff ? _bulbNight : _bulbDay, colorBlend);
      (libraryAssets.lampHaloSprite.material as THREE.SpriteMaterial).opacity = THREE.MathUtils.damp(
        (libraryAssets.lampHaloSprite.material as THREE.SpriteMaterial).opacity,
        isOff ? 0.85 : 0.06,
        6.5,
        dt
      );

      // Smooth damped hover, pull-out, and dramatic book-close-and-return-to-shelf animation
      const pulling = pullingRef.current;

      // Track start of return-to-shelf sequence
      if (pulling.returning !== activeReturningId) {
        activeReturningId = pulling.returning;
        returnAnimTime = 0;
        returnSlamPlayed = false;
        returnDoneFired = false;
        if (activeReturningId) {
          lastBaseCamPos = camera.position.clone();
          // Place returning book right in front of the viewer with its cover wide open!
          const target = libraryAssets.interactives.find((i) => i.id === activeReturningId);
          if (target) {
            target.group.position.set(0, 2.25, 3.3);
            target.group.rotation.set(0.08, 0, 0);
            target.group.scale.set(1.52, 1.52, 1.52);
            if (target.frontCoverPivot) target.frontCoverPivot.rotation.y = -2.5;
            if (target.innerGlowMat) target.innerGlowMat.opacity = 0.92;
          }
        }
      }

      if (activeReturningId) {
        returnAnimTime += dt;
        // Snap the incoming white blast flash away rapidly for instant teleport-back feel
        if (returnFlashRef.current) {
          returnFlashRef.current.style.opacity = String(Math.max(0, 1 - returnAnimTime / 0.24));
        }
      } else if (returnFlashRef.current) {
        returnFlashRef.current.style.opacity = '0';
      }

      libraryAssets.interactives.forEach((item) => {
        if (item.kind === 'switch') return;

        const isReturningThis = activeReturningId !== null && item.id === activeReturningId;
        const isPullingThis =
          !isReturningThis &&
          pulling.book !== null &&
          item.id === pulling.book &&
          (item.kind === 'book' ||
            item.scrollIndex === pulling.scrollIndex ||
            pulling.scrollIndex === null);
        const isHovered = !pulling.book && !activeReturningId && hoveredMeta === item;

        item.hoverAmount = THREE.MathUtils.damp(
          item.hoverAmount,
          isHovered ? 1 : 0,
          9,
          dt
        );

        if (isReturningThis) {
          const rt = returnAnimTime;
          if (rt < 1.15) {
            // Stage 1: Hover open while frost glow dims, then snap the 3D front cover SHUT!
            const closeP = Math.min(1, Math.max(0, (rt - 0.35) / 0.72));
            const snapEase = closeP * closeP * closeP;
            item.group.position.set(0, 2.25 + Math.sin(rt * 3) * 0.04, 3.3);
            item.group.rotation.set(0.08 * (1 - closeP), 0, 0);
            item.group.scale.set(1.52, 1.52, 1.52);
            if (item.frontCoverPivot) {
              item.frontCoverPivot.rotation.y = -2.5 * (1 - snapEase);
            }
            if (item.innerGlowMat) {
              item.innerGlowMat.opacity = Math.max(0, 0.92 * (1 - closeP * 1.15));
            }
            if (closeP >= 0.96 && !returnSlamPlayed) {
              returnSlamPlayed = true;
              playBookSlam();
            }
          } else if (rt < 1.85) {
            // Stage 2: Quick celebratory spin flourish with subtle upward float
            const sp = (rt - 1.15) / 0.7;
            const easedSp = 1 - Math.pow(1 - sp, 3);
            item.group.position.set(0, 2.25 + Math.sin(sp * Math.PI) * 0.48, 3.3 - sp * 0.35);
            item.group.rotation.set(0, easedSp * Math.PI * 2, Math.sin(sp * Math.PI) * 0.12);
            item.group.scale.setScalar(1.52 - sp * 0.08);
            if (item.frontCoverPivot) item.frontCoverPivot.rotation.y = 0;
            if (item.innerGlowMat) item.innerGlowMat.opacity = 0;
          } else {
            // Stage 3: Curved parabolic glide right back onto its center shelf slot!
            const ap = Math.min(1, (rt - 1.85) / 1.15);
            const easedAp = ap < 0.5 ? 2 * ap * ap : 1 - Math.pow(-2 * ap + 2, 2) / 2;
            const arcLift = Math.sin(ap * Math.PI) * 0.95;
            item.group.position.set(
              THREE.MathUtils.lerp(0, item.basePos.x, easedAp),
              THREE.MathUtils.lerp(2.25, item.basePos.y, easedAp) + arcLift,
              THREE.MathUtils.lerp(2.95, item.basePos.z, easedAp)
            );
            item.group.rotation.set(
              0,
              THREE.MathUtils.lerp(0, item.baseRot.y, easedAp),
              Math.sin(ap * Math.PI) * -0.06
            );
            const sc = THREE.MathUtils.lerp(1.44, 1.0, easedAp);
            item.group.scale.set(sc, sc, sc);
            if (item.frontCoverPivot) item.frontCoverPivot.rotation.y = 0;
            if (item.innerGlowMat) item.innerGlowMat.opacity = 0;

            if (ap >= 1 && !returnDoneFired) {
              returnDoneFired = true;
              if (lastBaseCamPos) {
                camera.position.copy(lastBaseCamPos);
                lastBaseCamPos = null;
              }
              callbacksRef.current.onReturnComplete?.();
            }
          }

          // Micro impact jolt on camera right as the cover slams shut
          if (lastBaseCamPos && rt >= 1.02 && rt < 1.32) {
            const amp = (1 - (rt - 1.02) / 0.3) * 0.14;
            camera.position.set(
              lastBaseCamPos.x + (Math.random() - 0.5) * amp,
              lastBaseCamPos.y + (Math.random() - 0.5) * amp,
              lastBaseCamPos.z
            );
          } else if (lastBaseCamPos && rt >= 1.32) {
            camera.position.copy(lastBaseCamPos);
          }
        } else if (isPullingThis) {
          _targetPos.set(0, item.kind === 'scroll' ? 2.5 : 2.15, item.id === 'winter' ? 3.2 : 2.95);
          _targetRot.set(0, 0, 0);
          item.group.position.x = THREE.MathUtils.damp(item.group.position.x, _targetPos.x, 4.5, dt);
          item.group.position.y = THREE.MathUtils.damp(item.group.position.y, _targetPos.y, 4.5, dt);
          item.group.position.z = THREE.MathUtils.damp(item.group.position.z, _targetPos.z, 4.5, dt);
          item.group.rotation.y = THREE.MathUtils.damp(item.group.rotation.y, _targetRot.y, 5, dt);
          item.group.scale.x = THREE.MathUtils.damp(item.group.scale.x, 1.38, 4.5, dt);
          item.group.scale.y = THREE.MathUtils.damp(item.group.scale.y, 1.38, 4.5, dt);
          item.group.scale.z = THREE.MathUtils.damp(item.group.scale.z, 1.38, 4.5, dt);
          if (item.id === 'winter' && item.frontCoverPivot) {
            item.frontCoverPivot.rotation.y = THREE.MathUtils.damp(item.frontCoverPivot.rotation.y, -2.35, 3.8, dt);
            if (item.innerGlowMat) {
              item.innerGlowMat.opacity = THREE.MathUtils.damp(item.innerGlowMat.opacity, 0.9, 4.2, dt);
            }
          }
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
          item.group.rotation.x = THREE.MathUtils.damp(item.group.rotation.x, 0, 8, dt);
          item.group.rotation.y = THREE.MathUtils.damp(
            item.group.rotation.y,
            item.baseRot.y + tiltY,
            8,
            dt
          );
          item.group.rotation.z = THREE.MathUtils.damp(item.group.rotation.z, 0, 8, dt);
          item.group.scale.x = THREE.MathUtils.damp(item.group.scale.x, 1 + item.hoverAmount * 0.06, 8, dt);
          item.group.scale.y = THREE.MathUtils.damp(item.group.scale.y, 1 + item.hoverAmount * 0.06, 8, dt);
          item.group.scale.z = THREE.MathUtils.damp(item.group.scale.z, 1 + item.hoverAmount * 0.06, 8, dt);
          if (item.frontCoverPivot) {
            item.frontCoverPivot.rotation.y = THREE.MathUtils.damp(item.frontCoverPivot.rotation.y, 0, 8, dt);
          }
          if (item.innerGlowMat) {
            item.innerGlowMat.opacity = THREE.MathUtils.damp(item.innerGlowMat.opacity, 0, 8, dt);
          }
        }

        if (item.accentMesh) {
          const mat = item.accentMesh.material as THREE.MeshBasicMaterial;
          mat.opacity = isPullingThis || isReturningThis ? 0 : item.hoverAmount * 0.42;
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
      loopRunning = false;
      wakeLoopRef.current = null;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      envTex.dispose();
      libraryAssets.disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const isPullingAny = pullingBook !== null || returningBook !== null;

  return (
    <div
      className={`relative h-[100dvh] w-full overflow-hidden select-none transition-colors duration-500 ${
        lightsOff ? 'bg-[#0B090C]' : 'bg-[#EFE3CE]'
      }`}
    >
      {/* Dedicated Isolated WebGL Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full touch-none" />

      {/* Top Safe-Area Wordmark Badge — Always 100% Visible on Every Phone Screen */}
      <div
        className={`pointer-events-none absolute top-0 inset-x-0 z-20 flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] transition-opacity duration-300 ${
          isPullingAny ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className={`inline-flex items-center gap-2 max-w-[94vw] px-3.5 py-1.5 rounded-full border transition-colors duration-500 ${
            lightsOff
              ? 'bg-[#1D1510]/95 border-[#D9A74A]/70 shadow-[0_6px_22px_-4px_rgba(255,203,107,0.22)]'
              : 'bg-[#FFFDF5]/95 border-[#C9963F]/80 shadow-[0_6px_18px_-6px_rgba(62,36,22,0.28)]'
          }`}
        >
          <FountainPenIcon
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-colors duration-500 ${
              lightsOff ? 'text-[#FBBF24]' : 'text-[#0284C7]'
            }`}
          />
          <span
            className={`font-mono-stamp text-[11px] sm:text-xs font-bold tracking-tight whitespace-nowrap truncate transition-colors duration-500 ${
              lightsOff ? 'text-[#FAF3E6]' : 'text-[#2B1810]'
            }`}
          >
            Abdullah hashmi's portfolio
          </span>
        </div>
      </div>

      {/* Hover Tooltip Label Positioned Cleanly Above Bottom Dock */}
      {hoveredInfo && !isPullingAny && (
        <div className="pointer-events-none absolute bottom-[max(5.8rem,calc(env(safe-area-inset-bottom)+5.2rem))] left-1/2 -translate-x-1/2 z-20 px-3.5 py-1.5 rounded-lg bg-[#2B1810]/92 border border-[#E6B86A]/70 text-[#FAF3E6] shadow-lg text-center whitespace-nowrap">
          <p className="text-xs font-extrabold leading-tight">{hoveredInfo.label}</p>
          <p className="font-mono-stamp text-[10px] text-[#FDE68A] leading-tight mt-0.5">
            {hoveredInfo.subtitle} · {hoveredInfo.isSwitch ? 'Click to flip' : 'Click to open'}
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
          className={`mb-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-t-lg border border-b-0 font-mono-stamp text-[10px] font-semibold cursor-pointer transition-colors duration-300 ${
            lightsOff
              ? 'bg-[#1D1510]/95 border-[#D9A74A]/60 text-[#FDE68A] hover:bg-[#2B1E15]'
              : 'bg-[#3E2416]/95 border-[#C9963F]/65 text-[#FAF3E6] hover:bg-[#2B1810]'
          }`}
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
            className={`w-full rounded-2xl border p-1.5 sm:p-2 overflow-x-auto no-scrollbar transition-colors duration-500 ${
              lightsOff
                ? 'bg-[#18120E]/95 border-[#D9A74A]/60 shadow-[0_14px_32px_-8px_rgba(0,0,0,0.75)]'
                : 'bg-[#FFFDF5]/95 border-[#C9963F]/80 shadow-[0_14px_30px_-8px_rgba(43,23,12,0.34)]'
            }`}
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
                onClick={onPickWinter}
                disabled={isPullingAny}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#0F294A] hover:bg-[#173B6A] border border-[#38BDF8]/80 text-[#E0F2FE] text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
              >
                <SnowflakeIcon className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0" />
                <span>Winter</span>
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

      {/* Incoming Whiteout Frost Blast Fade-Out Overlay (when returning from Chronicles of Winter) */}
      <div
        ref={returnFlashRef}
        className="pointer-events-none fixed inset-0 z-50 bg-[#F0F9FF] opacity-0"
      />
    </div>
  );
};
