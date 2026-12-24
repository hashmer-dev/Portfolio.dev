import * as THREE from 'three';
import {
  BookCoverOptions,
  createBookCoverTexture,
  createBookSpineTexture,
  createBrassPlaqueTexture,
  createFloorWoodTexture,
  createPageEdgesTexture,
  createPlasterWallTexture,
  createRadialGlowTexture,
  createScrollLabelTexture,
  createScrollParchmentTexture,
  createWoodTexture,
} from './libraryTextures';

export interface InteractiveTargetMeta {
  kind: 'book' | 'scroll' | 'switch';
  id: 'portfolio' | 'your-words' | 'winter' | 'diary' | 'world-time' | 'scrolls' | 'light-switch';
  scrollIndex?: number;
  label: string;
  subtitle: string;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  hoverAmount: number;
  accentMesh?: THREE.Mesh;
  frontCoverPivot?: THREE.Group;
  innerGlowMat?: THREE.MeshBasicMaterial;
}

export interface LibrarySceneAssets {
  disposables: Array<{ dispose: () => void }>;
  interactives: InteractiveTargetMeta[];
  globePivot: THREE.Group;
  switchLever: THREE.Group;
  switchPilotMat: THREE.MeshBasicMaterial;
  lampShadeMat: THREE.MeshStandardMaterial;
  lampBulbMat: THREE.MeshBasicMaterial;
  lampHaloSprite: THREE.Sprite;
}

const BOOK_COVERS: Record<
  'portfolio' | 'your-words' | 'winter' | 'diary' | 'world-time',
  {
    spineTop: string;
    spineBottom: string;
    spineBand: string;
    spineText: string;
    spineTitle: string;
    ribbonColor: number;
    pageTint: string;
    pageLine: string;
    hasBrassCorners?: boolean;
    cover: BookCoverOptions;
  }
> = {
  portfolio: {
    spineTop: '#0284C7',
    spineBottom: '#075985',
    spineBand: '#E0F2FE',
    spineText: '#FFFFFF',
    spineTitle: 'Portfolio',
    ribbonColor: 0x0284c7,
    pageTint: '#FFFDF5',
    pageLine: '#CBD5E1',
    cover: {
      bgTop: '#FFFDF5',
      bgBottom: '#FEF08A',
      borderColor: '#0284C7',
      labelTop: 'EDITION 2026',
      title: 'Portfolio',
      subtitle: 'Journal',
      footer: 'Abdullah · hashmer.dev',
      accentColor: '#0369A1',
      cardBg: '#FFFDF7',
      titleColor: '#0F172A',
    },
  },
  'your-words': {
    spineTop: '#F59E0B',
    spineBottom: '#B45309',
    spineBand: '#FEF3C7',
    spineText: '#FFFDF5',
    spineTitle: 'Your Words',
    ribbonColor: 0xf59e0b,
    pageTint: '#FFFDF5',
    pageLine: '#CBD5E1',
    cover: {
      bgTop: '#F0F9FF',
      bgBottom: '#BAE6FD',
      borderColor: '#0284C7',
      labelTop: 'NOTES',
      title: 'Your Words',
      subtitle: 'Guestbook',
      footer: 'Sticky Notes',
      accentColor: '#0369A1',
      cardBg: '#FEF9C3',
      titleColor: '#0F172A',
    },
  },
  winter: {
    spineTop: '#0284C7',
    spineBottom: '#08172E',
    spineBand: '#BAE6FD',
    spineText: '#E0F2FE',
    spineTitle: 'Chronicles of Winter',
    ribbonColor: 0x38bdf8,
    pageTint: '#E0F2FE',
    pageLine: '#7DD3FC',
    hasBrassCorners: true,
    cover: {
      bgTop: '#0F294A',
      bgBottom: '#030A18',
      borderColor: '#38BDF8',
      labelTop: 'REALM IV',
      title: 'Chronicles of Winter',
      subtitle: '3D Portal',
      footer: 'Enter the Snow Forest',
      accentColor: '#7DD3FC',
      cardBg: 'rgba(12, 34, 62, 0.92)',
      titleColor: '#F0F9FF',
      isWinter: true,
    },
  },
  diary: {
    spineTop: '#6B3A1B',
    spineBottom: '#3B1E0C',
    spineBand: '#E6B86A',
    spineText: '#F6EAD2',
    spineTitle: 'Magic Diary',
    ribbonColor: 0x991b1b,
    pageTint: '#EFE0C1',
    pageLine: '#B8925C',
    hasBrassCorners: true,
    cover: {
      bgTop: '#EFE0C2',
      bgBottom: '#CEA971',
      borderColor: '#6B3A1B',
      labelTop: 'ARCANE',
      title: 'Magic Diary',
      subtitle: 'Ask in Ink',
      footer: 'Old Parchment AI',
      accentColor: '#5C2F12',
      cardBg: '#F6EAD2',
      titleColor: '#231208',
      isHandwritten: true,
      isAged: true,
    },
  },
  'world-time': {
    spineTop: '#0F766E',
    spineBottom: '#134E4A',
    spineBand: '#CCFBF1',
    spineText: '#F0FDFA',
    spineTitle: 'World Time',
    ribbonColor: 0x0d9488,
    pageTint: '#FFFDF5',
    pageLine: '#CBD5E1',
    cover: {
      bgTop: '#F0FDFA',
      bgBottom: '#99F6E4',
      borderColor: '#0D9488',
      labelTop: 'TRAVEL ATLAS',
      title: 'World Time',
      subtitle: '8 Countries',
      footer: 'Live Clocks & Facts',
      accentColor: '#115E59',
      cardBg: '#FFFFFF',
      titleColor: '#0F172A',
    },
  },
};

function track<T extends { dispose: () => void }>(
  disposables: Array<{ dispose: () => void }>,
  item: T
): T {
  disposables.push(item);
  return item;
}

function buildInteractive3DBook(
  id: 'portfolio' | 'your-words' | 'winter' | 'diary' | 'world-time',
  maxAnisotropy: number,
  brassMat: THREE.MeshStandardMaterial,
  disposables: Array<{ dispose: () => void }>
): {
  group: THREE.Group;
  frontCoverPivot: THREE.Group;
  innerGlowMat?: THREE.MeshBasicMaterial;
} {
  const spec = BOOK_COVERS[id];
  const group = new THREE.Group();
  const bookW = 0.94;
  const bookH = 1.44;
  const bookD = 0.28;
  const coverThick = 0.032;

  const coverTex = track(disposables, createBookCoverTexture(maxAnisotropy, spec.cover));
  const spineTex = track(
    disposables,
    createBookSpineTexture(
      maxAnisotropy,
      spec.spineTop,
      spec.spineBottom,
      spec.spineBand,
      spec.spineText,
      spec.spineTitle
    )
  );
  const edgeTex = track(
    disposables,
    createPageEdgesTexture(maxAnisotropy, spec.pageTint, spec.pageLine)
  );

  // Matte Lambert materials eliminate specular environment glare so cover & spine text stays razor-crisp
  const spineMat = track(
    disposables,
    new THREE.MeshLambertMaterial({
      map: spineTex,
    })
  );
  const boardColorMat = track(
    disposables,
    new THREE.MeshLambertMaterial({
      color: spec.spineBottom,
    })
  );
  const coverFrontMat = track(
    disposables,
    new THREE.MeshLambertMaterial({
      map: coverTex,
    })
  );
  const pageMat = track(
    disposables,
    new THREE.MeshLambertMaterial({
      map: edgeTex,
    })
  );
  const ribbonMat = track(
    disposables,
    new THREE.MeshLambertMaterial({
      color: spec.ribbonColor,
      side: THREE.DoubleSide,
    })
  );

  // Pivot sits at bottom-center so books rest flush on the shelf plank
  const inner = new THREE.Group();
  inner.position.y = bookH / 2;
  group.add(inner);

  // 1. Page Block (recessed slightly inside hardcover boards)
  const pagesGeo = track(
    disposables,
    new THREE.BoxGeometry(bookW - 0.07, bookH - 0.07, bookD - coverThick * 2)
  );
  const pagesMesh = new THREE.Mesh(pagesGeo, pageMat);
  pagesMesh.position.x = 0.025;
  pagesMesh.castShadow = true;
  pagesMesh.receiveShadow = true;
  inner.add(pagesMesh);

  // Exposed inner glowing portal page inside Chronicles of Winter when cover swings open
  let innerGlowMat: THREE.MeshBasicMaterial | undefined;
  if (id === 'winter') {
    innerGlowMat = track(
      disposables,
      new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0,
      })
    );
    const glowPlane = new THREE.Mesh(
      track(disposables, new THREE.PlaneGeometry(bookW - 0.14, bookH - 0.14)),
      innerGlowMat
    );
    glowPlane.position.set(0.02, 0, bookD / 2 - coverThick + 0.004);
    inner.add(glowPlane);
  }

  // 2. Hinged Front Cover Board (pivots along the spine edge so it can visibly swing open and slam shut)
  const frontCoverPivot = new THREE.Group();
  frontCoverPivot.position.set(-bookW / 2 + 0.015, 0, bookD / 2 - coverThick / 2);
  inner.add(frontCoverPivot);

  const coverGeo = track(disposables, new THREE.BoxGeometry(bookW, bookH, coverThick));
  const frontMats = [boardColorMat, boardColorMat, boardColorMat, boardColorMat, coverFrontMat, boardColorMat];
  const frontCover = new THREE.Mesh(coverGeo, frontMats);
  frontCover.position.set(bookW / 2 - 0.015, 0, 0);
  frontCover.castShadow = true;
  frontCover.receiveShadow = true;
  frontCoverPivot.add(frontCover);

  // 3. Back Cover Board
  const backCover = new THREE.Mesh(coverGeo, boardColorMat);
  backCover.position.z = -bookD / 2 + coverThick / 2;
  backCover.castShadow = true;
  backCover.receiveShadow = true;
  inner.add(backCover);

  // 4. Spine Plate (curved-feeling thicker block on left edge)
  const spineGeo = track(disposables, new THREE.BoxGeometry(0.055, bookH + 0.004, bookD + 0.006));
  const spineMats = [boardColorMat, spineMat, boardColorMat, boardColorMat, boardColorMat, boardColorMat];
  const spineMesh = new THREE.Mesh(spineGeo, spineMats);
  spineMesh.position.x = -bookW / 2 + 0.015;
  spineMesh.castShadow = true;
  inner.add(spineMesh);

  // 5. Raised Spine Bands (4 tactile ridges)
  const bandGeo = track(disposables, new THREE.BoxGeometry(0.068, 0.036, bookD + 0.014));
  [-0.5, -0.18, 0.18, 0.5].forEach((by) => {
    const band = new THREE.Mesh(bandGeo, spec.hasBrassCorners ? brassMat : boardColorMat);
    band.position.set(-bookW / 2 + 0.012, by, 0);
    inner.add(band);
  });

  // 6. Optional Brass Corner Guards on hinged cover (Magic Diary & Chronicles of Winter)
  if (spec.hasBrassCorners) {
    const cornerGeo = track(disposables, new THREE.BoxGeometry(0.1, 0.1, coverThick + 0.016));
    const topR = new THREE.Mesh(cornerGeo, brassMat);
    topR.position.set(bookW - 0.065, bookH / 2 - 0.05, 0);
    const botR = new THREE.Mesh(cornerGeo, brassMat);
    botR.position.set(bookW - 0.065, -bookH / 2 + 0.05, 0);
    frontCoverPivot.add(topR, botR);
  }

  // 7. Hanging Bookmark Ribbon Tail below book pages
  const ribbonGeo = track(disposables, new THREE.PlaneGeometry(0.075, 0.15));
  const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbon.position.set(0.16, -bookH / 2 + 0.06, bookD / 2 + 0.01);
  ribbon.rotation.z = -0.06;
  inner.add(ribbon);

  return { group, frontCoverPivot, innerGlowMat };
}

function buildInteractive3DScroll(
  scrollNumber: string,
  title: string,
  isComingSoon: boolean,
  maxAnisotropy: number,
  darkWoodMat: THREE.MeshStandardMaterial,
  brassMat: THREE.MeshStandardMaterial,
  disposables: Array<{ dispose: () => void }>
): THREE.Group {
  const group = new THREE.Group();
  const scrollLength = 1.95;
  const radius = 0.21;

  const parchTex = track(
    disposables,
    createScrollParchmentTexture(maxAnisotropy, isComingSoon)
  );
  const labelTex = track(
    disposables,
    createScrollLabelTexture(maxAnisotropy, scrollNumber, title, isComingSoon)
  );
  // Matte Lambert parchment & label banner keep scroll typography clear without glossy reflections
  const parchMat = track(
    disposables,
    new THREE.MeshLambertMaterial({
      map: parchTex,
    })
  );
  const labelMat = track(
    disposables,
    new THREE.MeshLambertMaterial({
      map: labelTex,
    })
  );
  const ribbonBandMat = track(
    disposables,
    new THREE.MeshLambertMaterial({
      color: isComingSoon ? 0x451a03 : 0x3e2416,
    })
  );

  const sealMat = track(
    disposables,
    new THREE.MeshStandardMaterial({
      color: isComingSoon ? 0xd97706 : 0x991b1b,
      roughness: 0.58,
      metalness: 0.04,
    })
  );

  const inner = new THREE.Group();
  inner.position.y = radius;
  group.add(inner);

  // 1. Rolled Parchment Body (horizontal cylinder aligned along X)
  const bodyGeo = track(disposables, new THREE.CylinderGeometry(radius, radius, scrollLength, 20));
  bodyGeo.rotateZ(Math.PI / 2);
  const bodyMesh = new THREE.Mesh(bodyGeo, parchMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  inner.add(bodyMesh);

  // 1b. Center wrapped velvet ribbon collar
  const wrapGeo = track(disposables, new THREE.CylinderGeometry(radius + 0.008, radius + 0.008, 0.24, 18));
  wrapGeo.rotateZ(Math.PI / 2);
  const wrapMesh = new THREE.Mesh(wrapGeo, ribbonBandMat);
  inner.add(wrapMesh);

  // 1c. Crisp upright front-facing label banner above the center seal
  const tagGeo = track(disposables, new THREE.BoxGeometry(1.52, 0.28, 0.032));
  const tagMesh = new THREE.Mesh(tagGeo, labelMat);
  tagMesh.position.set(0, 0.01, radius + 0.012);
  inner.add(tagMesh);

  // 2. Wooden Roller Core Bar protruding out both sides
  const coreGeo = track(disposables, new THREE.CylinderGeometry(0.085, 0.085, scrollLength + 0.36, 12));
  coreGeo.rotateZ(Math.PI / 2);
  const coreMesh = new THREE.Mesh(coreGeo, darkWoodMat);
  coreMesh.castShadow = true;
  inner.add(coreMesh);

  // 3. Turned Brass End Finials
  const finialGeo = track(disposables, new THREE.SphereGeometry(0.115, 12, 10));
  const ringGeo = track(disposables, new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12));
  ringGeo.rotateZ(Math.PI / 2);

  [-1, 1].forEach((side) => {
    const cap = new THREE.Mesh(finialGeo, brassMat);
    cap.position.x = side * (scrollLength / 2 + 0.21);
    cap.scale.set(1.2, 0.95, 0.95);
    cap.castShadow = true;
    inner.add(cap);

    const collar = new THREE.Mesh(ringGeo, brassMat);
    collar.position.x = side * (scrollLength / 2 + 0.02);
    inner.add(collar);
  });

  // 4. Stamped Wax Seal Medallion tucked cleanly beneath the label edge
  const sealGeo = track(disposables, new THREE.CylinderGeometry(0.088, 0.1, 0.038, 18));
  sealGeo.rotateX(Math.PI / 2);
  const sealMesh = new THREE.Mesh(sealGeo, sealMat);
  sealMesh.position.set(0, -0.155, radius + 0.008);
  inner.add(sealMesh);

  const sealRimGeo = track(disposables, new THREE.TorusGeometry(0.072, 0.015, 10, 20));
  const sealRim = new THREE.Mesh(sealRimGeo, brassMat);
  sealRim.position.set(0, -0.155, radius + 0.024);
  inner.add(sealRim);

  return group;
}

function buildBankersLamp(
  brassMat: THREE.MeshStandardMaterial,
  disposables: Array<{ dispose: () => void }>
): {
  group: THREE.Group;
  shadeMat: THREE.MeshStandardMaterial;
  bulbMat: THREE.MeshBasicMaterial;
  haloSprite: THREE.Sprite;
} {
  const lamp = new THREE.Group();
  const baseGeo = track(disposables, new THREE.CylinderGeometry(0.24, 0.3, 0.09, 20));
  const base = new THREE.Mesh(baseGeo, brassMat);
  base.position.y = 0.045;
  base.castShadow = true;
  lamp.add(base);

  const stemGeo = track(disposables, new THREE.CylinderGeometry(0.04, 0.05, 0.68, 12));
  const stem = new THREE.Mesh(stemGeo, brassMat);
  stem.position.y = 0.38;
  stem.castShadow = true;
  lamp.add(stem);

  const shadeMat = track(
    disposables,
    new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      emissive: 0x10b981,
      emissiveIntensity: 0.25,
      roughness: 0.26,
      metalness: 0.08,
    })
  );
  const shadeGeo = track(disposables, new THREE.CylinderGeometry(0.16, 0.38, 0.28, 22, 1, false));
  const shade = new THREE.Mesh(shadeGeo, shadeMat);
  shade.position.y = 0.74;
  shade.castShadow = true;
  lamp.add(shade);

  const bulbMat = track(
    disposables,
    new THREE.MeshBasicMaterial({ color: 0xfde68a })
  );
  const bulbGeo = track(disposables, new THREE.SphereGeometry(0.11, 14, 10));
  const bulb = new THREE.Mesh(bulbGeo, bulbMat);
  bulb.position.y = 0.63;
  lamp.add(bulb);

  // Soft warm radial halo beneath the lamp shade that swells brightly when room lights turn off
  const haloTex = track(disposables, createRadialGlowTexture());
  const haloMat = track(
    disposables,
    new THREE.SpriteMaterial({
      map: haloTex,
      color: 0xffd27d,
      transparent: true,
      opacity: 0.06,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  const haloSprite = new THREE.Sprite(haloMat);
  haloSprite.position.set(0, 0.56, 0.08);
  haloSprite.scale.set(2.4, 2.4, 1);
  lamp.add(haloSprite);

  return { group: lamp, shadeMat, bulbMat, haloSprite };
}

function buildLightSwitchBoard(
  darkWoodMat: THREE.Material,
  brassMat: THREE.MeshStandardMaterial,
  disposables: Array<{ dispose: () => void }>
): {
  group: THREE.Group;
  lever: THREE.Group;
  pilotMat: THREE.MeshBasicMaterial;
} {
  const group = new THREE.Group();

  // Beveled walnut mounting box
  const backGeo = track(disposables, new THREE.BoxGeometry(0.42, 0.62, 0.06));
  const backPlate = new THREE.Mesh(backGeo, darkWoodMat);
  backPlate.castShadow = true;
  backPlate.receiveShadow = true;
  group.add(backPlate);

  // Brushed brass faceplate
  const faceGeo = track(disposables, new THREE.BoxGeometry(0.3, 0.48, 0.032));
  const facePlate = new THREE.Mesh(faceGeo, brassMat);
  facePlate.position.z = 0.036;
  group.add(facePlate);

  // Tiny top & bottom brass screw rivets
  const screwGeo = track(disposables, new THREE.CylinderGeometry(0.018, 0.018, 0.02, 10));
  screwGeo.rotateX(Math.PI / 2);
  [-0.185, 0.185].forEach((sy) => {
    const screw = new THREE.Mesh(screwGeo, darkWoodMat);
    screw.position.set(0, sy, 0.052);
    group.add(screw);
  });

  // Matte recessed toggle slot
  const slotMat = track(
    disposables,
    new THREE.MeshLambertMaterial({ color: 0x1e140c })
  );
  const slotGeo = track(disposables, new THREE.BoxGeometry(0.11, 0.2, 0.03));
  const slot = new THREE.Mesh(slotGeo, slotMat);
  slot.position.set(0, 0.02, 0.045);
  group.add(slot);

  // Pivoting toggle lever (rotates up = lights ON, down = lights OFF)
  const lever = new THREE.Group();
  lever.position.set(0, 0.02, 0.05);
  lever.rotation.x = -0.45;
  group.add(lever);

  const armGeo = track(disposables, new THREE.BoxGeometry(0.055, 0.055, 0.12));
  const arm = new THREE.Mesh(armGeo, brassMat);
  arm.position.z = 0.05;
  lever.add(arm);

  const tipMat = track(
    disposables,
    new THREE.MeshLambertMaterial({ color: 0xfff8e1 })
  );
  const tipGeo = track(disposables, new THREE.SphereGeometry(0.042, 12, 10));
  const tip = new THREE.Mesh(tipGeo, tipMat);
  tip.scale.set(1, 0.85, 1.15);
  tip.position.z = 0.115;
  lever.add(tip);

  // Subtle amber pilot indicator dot (glows warmly when room lights are off so users can find it again)
  const pilotMat = track(
    disposables,
    new THREE.MeshBasicMaterial({ color: 0x92400e })
  );
  const pilotGeo = track(disposables, new THREE.CylinderGeometry(0.028, 0.028, 0.02, 14));
  pilotGeo.rotateX(Math.PI / 2);
  const pilot = new THREE.Mesh(pilotGeo, pilotMat);
  pilot.position.set(0, -0.125, 0.052);
  group.add(pilot);

  return { group, lever, pilotMat };
}

function buildMiniGlobe(
  darkWoodMat: THREE.MeshStandardMaterial,
  brassMat: THREE.MeshStandardMaterial,
  disposables: Array<{ dispose: () => void }>
): { group: THREE.Group; globePivot: THREE.Group } {
  const group = new THREE.Group();
  const baseGeo = track(disposables, new THREE.CylinderGeometry(0.2, 0.25, 0.07, 18));
  const base = new THREE.Mesh(baseGeo, darkWoodMat);
  base.position.y = 0.035;
  base.castShadow = true;
  group.add(base);

  const postGeo = track(disposables, new THREE.CylinderGeometry(0.025, 0.035, 0.22, 12));
  const post = new THREE.Mesh(postGeo, brassMat);
  post.position.y = 0.16;
  group.add(post);

  const ringGeo = track(disposables, new THREE.TorusGeometry(0.32, 0.022, 10, 28, Math.PI * 1.25));
  const meridian = new THREE.Mesh(ringGeo, brassMat);
  meridian.position.y = 0.56;
  meridian.rotation.z = -Math.PI * 0.65;
  group.add(meridian);

  const globePivot = new THREE.Group();
  globePivot.position.y = 0.56;
  globePivot.rotation.z = 0.28;
  group.add(globePivot);

  // Procedural globe canvas map
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0E7490';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#E6C78B';
  // Stylized continent shapes
  ctx.beginPath();
  ctx.ellipse(58, 44, 28, 18, -0.2, 0, Math.PI * 2);
  ctx.ellipse(76, 84, 14, 22, 0.2, 0, Math.PI * 2);
  ctx.ellipse(144, 42, 24, 14, 0.1, 0, Math.PI * 2);
  ctx.ellipse(148, 74, 18, 22, -0.1, 0, Math.PI * 2);
  ctx.ellipse(196, 46, 32, 18, 0.1, 0, Math.PI * 2);
  ctx.ellipse(212, 92, 14, 9, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,248,220,0.35)';
  ctx.lineWidth = 1;
  for (let y = 16; y < 128; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const globeTex = track(disposables, new THREE.CanvasTexture(canvas));
  globeTex.colorSpace = THREE.SRGBColorSpace;
  const globeMat = track(
    disposables,
    new THREE.MeshStandardMaterial({
      map: globeTex,
      roughness: 0.46,
      metalness: 0.08,
    })
  );
  const sphereGeo = track(disposables, new THREE.SphereGeometry(0.27, 24, 18));
  const sphere = new THREE.Mesh(sphereGeo, globeMat);
  sphere.castShadow = true;
  globePivot.add(sphere);

  return { group, globePivot };
}

function buildLibraryLadder(
  woodMat: THREE.Material,
  brassMat: THREE.MeshStandardMaterial,
  disposables: Array<{ dispose: () => void }>
): THREE.Group {
  const ladder = new THREE.Group();
  const railGeo = track(disposables, new THREE.BoxGeometry(0.08, 4.9, 0.1));
  [-0.36, 0.36].forEach((rx) => {
    const rail = new THREE.Mesh(railGeo, woodMat);
    rail.position.set(rx, 2.45, 0);
    rail.castShadow = true;
    ladder.add(rail);
  });

  const rungGeo = track(disposables, new THREE.BoxGeometry(0.76, 0.05, 0.08));
  for (let i = 0; i < 8; i++) {
    const rung = new THREE.Mesh(rungGeo, woodMat);
    rung.position.set(0, 0.55 + i * 0.55, 0);
    ladder.add(rung);
  }

  // Brass top hooks
  const hookGeo = track(disposables, new THREE.TorusGeometry(0.075, 0.02, 8, 16, Math.PI));
  [-0.36, 0.36].forEach((rx) => {
    const hook = new THREE.Mesh(hookGeo, brassMat);
    hook.position.set(rx, 4.9, -0.05);
    hook.rotation.y = Math.PI / 2;
    ladder.add(hook);
  });

  return ladder;
}

export function buildLibraryScene(
  scene: THREE.Scene,
  maxAnisotropy: number
): LibrarySceneAssets {
  const disposables: Array<{ dispose: () => void }> = [];
  const interactives: InteractiveTargetMeta[] = [];

  // Shared PBR Materials
  const wallTex = track(disposables, createPlasterWallTexture(maxAnisotropy));
  const floorTex = track(disposables, createFloorWoodTexture(maxAnisotropy));
  const darkWoodTex = track(disposables, createWoodTexture(maxAnisotropy, '#5B361E', '#361D0D', '#784A2A', 2, 1));
  const warmWoodTex = track(disposables, createWoodTexture(maxAnisotropy, '#7A4A28', '#4F2D15', '#9A633A', 2, 1));
  const backPanelTex = track(disposables, createWoodTexture(maxAnisotropy, '#3E2414', '#26140A', '#56341D', 2, 2));

  const wallMat = track(
    disposables,
    new THREE.MeshLambertMaterial({ map: wallTex })
  );
  const floorMat = track(
    disposables,
    new THREE.MeshLambertMaterial({ map: floorTex })
  );
  const darkWoodMat = track(
    disposables,
    new THREE.MeshStandardMaterial({ map: darkWoodTex, roughness: 0.56, metalness: 0.04 })
  );
  const warmWoodMat = track(
    disposables,
    new THREE.MeshLambertMaterial({ map: warmWoodTex })
  );
  const backPanelMat = track(
    disposables,
    new THREE.MeshLambertMaterial({ map: backPanelTex })
  );
  const brassMat = track(
    disposables,
    new THREE.MeshStandardMaterial({
      color: 0xd9a74a,
      roughness: 0.22,
      metalness: 0.9,
      envMapIntensity: 1.45,
    })
  );

  // Room Floor & Back Wall
  const floorGeo = track(disposables, new THREE.PlaneGeometry(34, 24));
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  scene.add(floor);

  const wallGeo = track(disposables, new THREE.PlaneGeometry(34, 16));
  const backWall = new THREE.Mesh(wallGeo, wallMat);
  backWall.position.set(0, 8, -2.15);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Warm library wainscoting trim along bottom of wall
  const wainscotGeo = track(disposables, new THREE.BoxGeometry(34, 1.35, 0.16));
  const wainscot = new THREE.Mesh(wainscotGeo, darkWoodMat);
  wainscot.position.set(0, 0.675, -2.07);
  wainscot.receiveShadow = true;
  scene.add(wainscot);

  // Main Center Grand Bookcase (holds the 4 interactive books & 2 interactive scrolls)
  const mainCase = new THREE.Group();
  mainCase.position.set(0, 0, -1.2);
  scene.add(mainCase);

  const caseW = 6.3;
  const caseH = 6.1;
  const caseD = 1.45;

  // Back recessed panel
  const mainBackGeo = track(disposables, new THREE.BoxGeometry(caseW - 0.1, caseH - 0.1, 0.12));
  const mainBack = new THREE.Mesh(mainBackGeo, backPanelMat);
  mainBack.position.set(0, caseH / 2, -caseD / 2 + 0.06);
  mainBack.receiveShadow = true;
  mainCase.add(mainBack);

  // Side uprights
  const sideGeo = track(disposables, new THREE.BoxGeometry(0.28, caseH, caseD));
  [-caseW / 2, caseW / 2].forEach((sx) => {
    const side = new THREE.Mesh(sideGeo, darkWoodMat);
    side.position.set(sx, caseH / 2, 0);
    side.castShadow = true;
    side.receiveShadow = true;
    mainCase.add(side);

    // Subtle brass vertical trim inlay
    const trimGeo = track(disposables, new THREE.BoxGeometry(0.05, caseH - 0.8, 0.04));
    const trim = new THREE.Mesh(trimGeo, brassMat);
    trim.position.set(sx, caseH / 2, caseD / 2 + 0.01);
    mainCase.add(trim);
  });

  // Base plinth
  const plinthGeo = track(disposables, new THREE.BoxGeometry(caseW + 0.56, 0.48, caseD + 0.24));
  const plinth = new THREE.Mesh(plinthGeo, darkWoodMat);
  plinth.position.set(0, 0.24, 0.08);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  mainCase.add(plinth);

  // Crown molding cornice top
  const corniceGeo = track(disposables, new THREE.BoxGeometry(caseW + 0.72, 0.34, caseD + 0.38));
  const cornice = new THREE.Mesh(corniceGeo, darkWoodMat);
  cornice.position.set(0, caseH + 0.12, 0.14);
  cornice.castShadow = true;
  mainCase.add(cornice);

  // Shelf planks (y positions of plank TOP surfaces)
  const shelfTops = [0.64, 1.98, 3.92, 5.56];
  const shelfGeo = track(disposables, new THREE.BoxGeometry(caseW - 0.16, 0.16, caseD));
  const lipGeo = track(disposables, new THREE.BoxGeometry(caseW - 0.1, 0.06, 0.06));
  shelfTops.forEach((topY) => {
    const plank = new THREE.Mesh(shelfGeo, warmWoodMat);
    plank.position.set(0, topY - 0.08, 0);
    plank.castShadow = true;
    plank.receiveShadow = true;
    mainCase.add(plank);

    const brassLip = new THREE.Mesh(lipGeo, brassMat);
    brassLip.position.set(0, topY - 0.09, caseD / 2 + 0.015);
    mainCase.add(brassLip);
  });

  // Brass Library Header Plaque above middle hero shelf (kept gleaming metallic!)
  const booksPlaqueTex = track(
    disposables,
    createBrassPlaqueTexture(maxAnisotropy, 'LIBRARY COLLECTION')
  );
  const plaqueMat = track(
    disposables,
    new THREE.MeshStandardMaterial({
      map: booksPlaqueTex,
      roughness: 0.2,
      metalness: 0.82,
      envMapIntensity: 1.65,
    })
  );
  const plaqueGeo = track(disposables, new THREE.BoxGeometry(2.35, 0.34, 0.05));
  const booksPlaque = new THREE.Mesh(plaqueGeo, plaqueMat);
  booksPlaque.position.set(0, 3.92 - 0.08, caseD / 2 + 0.06);
  mainCase.add(booksPlaque);

  // Brass Plaque for Projects Scroll Compiler below scroll rack lip (kept gleaming metallic!)
  const scrollsPlaqueTex = track(
    disposables,
    createBrassPlaqueTexture(maxAnisotropy, 'PROJECTS SCROLL COMPILER')
  );
  const scrollsPlaqueMat = track(
    disposables,
    new THREE.MeshStandardMaterial({
      map: scrollsPlaqueTex,
      roughness: 0.2,
      metalness: 0.82,
      envMapIntensity: 1.65,
    })
  );
  const scrollsPlaque = new THREE.Mesh(
    track(disposables, new THREE.BoxGeometry(2.85, 0.32, 0.05)),
    scrollsPlaqueMat
  );
  scrollsPlaque.position.set(0, 1.98 - 0.08, caseD / 2 + 0.06);
  mainCase.add(scrollsPlaque);

  // Horizontal Brass Ladder Rail near top (trimmed flush inside flanking bookcases)
  const railGeo = track(disposables, new THREE.CylinderGeometry(0.035, 0.035, 13.15, 12));
  railGeo.rotateZ(Math.PI / 2);
  const ladderRail = new THREE.Mesh(railGeo, brassMat);
  ladderRail.position.set(0, 5.25, caseD / 2 + 0.22);
  mainCase.add(ladderRail);

  const railCapGeo = track(disposables, new THREE.SphereGeometry(0.055, 10, 8));
  [-6.575, 6.575].forEach((rx) => {
    const cap = new THREE.Mesh(railCapGeo, brassMat);
    cap.position.set(rx, 5.25, caseD / 2 + 0.22);
    mainCase.add(cap);
  });

  // Flanking Side Bookcases (for grand dynamic library feel!)
  const buildSideCase = (offsetX: number) => {
    const sc = new THREE.Group();
    sc.position.set(offsetX, 0, -1.38);
    scene.add(sc);

    const w = 3.2;
    const h = 5.95;
    const d = 1.2;

    const back = new THREE.Mesh(
      track(disposables, new THREE.BoxGeometry(w - 0.1, h - 0.1, 0.1)),
      backPanelMat
    );
    back.position.set(0, h / 2, -d / 2 + 0.05);
    sc.add(back);

    const sGeo = track(disposables, new THREE.BoxGeometry(0.24, h, d));
    [-w / 2, w / 2].forEach((x) => {
      const side = new THREE.Mesh(sGeo, darkWoodMat);
      side.position.set(x, h / 2, 0);
      side.castShadow = true;
      side.receiveShadow = true;
      sc.add(side);
    });

    const pPlinth = new THREE.Mesh(
      track(disposables, new THREE.BoxGeometry(w + 0.36, 0.44, d + 0.18)),
      darkWoodMat
    );
    pPlinth.position.set(0, 0.22, 0.06);
    sc.add(pPlinth);

    const pCornice = new THREE.Mesh(
      track(disposables, new THREE.BoxGeometry(w + 0.48, 0.3, d + 0.26)),
      darkWoodMat
    );
    pCornice.position.set(0, h + 0.1, 0.1);
    sc.add(pCornice);

    const shGeo = track(disposables, new THREE.BoxGeometry(w - 0.16, 0.14, d));
    [0.64, 1.98, 3.28, 4.58].forEach((topY) => {
      const plank = new THREE.Mesh(shGeo, warmWoodMat);
      plank.position.set(0, topY - 0.07, 0);
      plank.receiveShadow = true;
      sc.add(plank);
    });
  };

  buildSideCase(-5.15);
  buildSideCase(5.15);

  // Decorative Instanced Books across side shelves & main top shelf
  const decoGeo = track(disposables, new THREE.BoxGeometry(1, 1, 1));
  const decoMat = track(
    disposables,
    new THREE.MeshLambertMaterial({ color: 0xffffff })
  );
  const decoPalette = [
    0x7c2d12, 0x1e3a5f, 0x14532d, 0x713f12, 0x4c1d95, 0x831843, 0x0f766e, 0x92400e, 0x334155,
    0xb45309, 0x5c3419,
  ];
  const decoMatrices: THREE.Matrix4[] = [];
  const decoColors: THREE.Color[] = [];
  const dummy = new THREE.Object3D();

  const populateRow = (centerX: number, topY: number, z: number, startX: number, endX: number, seed: number) => {
    let x = startX;
    let i = 0;
    while (x < endX - 0.18) {
      const pseudo = Math.abs(Math.sin((seed + i) * 12.9898) * 43758.5453) % 1;
      const bw = 0.18 + pseudo * 0.12;
      const bh = 0.78 + (((pseudo * 7) % 1) * 0.34);
      const bd = 0.68 + (((pseudo * 13) % 1) * 0.18);
      dummy.position.set(centerX + x + bw / 2, topY + bh / 2, z + (pseudo - 0.5) * 0.08);
      dummy.rotation.set(0, 0, i % 11 === 0 ? 0.12 : 0);
      dummy.scale.set(bw, bh, bd);
      dummy.updateMatrix();
      decoMatrices.push(dummy.matrix.clone());
      decoColors.push(new THREE.Color(decoPalette[(seed * 3 + i) % decoPalette.length]));
      x += bw + (i % 7 === 0 ? 0.08 : 0.015);
      i++;
    }
  };

  // Main bookcase top decorative shelf (between 3.92 and 5.56)
  populateRow(0, 3.92, -1.32, -2.75, 2.75, 1);

  // Side bookcases decorative rows
  [-5.15, 5.15].forEach((cx, sIdx) => {
    [0.64, 1.98, 3.28, 4.58].forEach((ty, rIdx) => {
      populateRow(cx, ty, -1.48, -1.32, 1.32, (sIdx + 2) * 10 + rIdx);
    });
  });

  const decoInstanced = new THREE.InstancedMesh(decoGeo, decoMat, decoMatrices.length);
  decoInstanced.castShadow = false;
  decoInstanced.receiveShadow = true;
  decoMatrices.forEach((m, idx) => {
    decoInstanced.setMatrixAt(idx, m);
    decoInstanced.setColorAt(idx, decoColors[idx]);
  });
  decoInstanced.instanceMatrix.needsUpdate = true;
  if (decoInstanced.instanceColor) decoInstanced.instanceColor.needsUpdate = true;
  decoInstanced.computeBoundingSphere();
  scene.add(decoInstanced);

  // Charming Library Props on Top Cornice & Side Shelves
  const {
    group: lamp,
    shadeMat: lampShadeMat,
    bulbMat: lampBulbMat,
    haloSprite: lampHaloSprite,
  } = buildBankersLamp(brassMat, disposables);
  lamp.position.set(-2.35, 6.39, -0.78);
  scene.add(lamp);

  const { group: globeGroup, globePivot } = buildMiniGlobe(darkWoodMat, brassMat, disposables);
  globeGroup.position.set(2.25, 6.39, -0.92);
  scene.add(globeGroup);

  // Leaning Wooden Library Ladder on the right side bookcase
  const ladder = buildLibraryLadder(warmWoodMat, brassMat, disposables);
  ladder.position.set(3.45, 0, -0.05);
  ladder.rotation.x = -0.18;
  scene.add(ladder);

  // --- 5 INTERACTIVE 3D HERO BOOKS (Middle Shelf: top surface y = 1.98) ---
  const heroShelfY = 1.98;
  const heroBooksSpec: Array<{
    id: 'portfolio' | 'your-words' | 'winter' | 'diary' | 'world-time';
    label: string;
    subtitle: string;
    x: number;
    rotY: number;
  }> = [
    { id: 'portfolio', label: 'Portfolio', subtitle: 'Journal · 7 Pages', x: -2.28, rotY: 0.14 },
    { id: 'your-words', label: 'Your Words', subtitle: 'Guestbook Notes', x: -1.14, rotY: 0.07 },
    { id: 'winter', label: 'Chronicles of Winter', subtitle: '3D Portal Experience', x: 0, rotY: 0 },
    { id: 'diary', label: 'Magic Diary', subtitle: 'Old Parchment AI', x: 1.14, rotY: -0.07 },
    { id: 'world-time', label: 'World Time', subtitle: '8 Countries Atlas', x: 2.28, rotY: -0.14 },
  ];

  const invisibleHitMat = track(
    disposables,
    new THREE.MeshBasicMaterial({ visible: false })
  );
  const glowRingMatBase = new THREE.MeshBasicMaterial({
    color: 0xfde047,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  track(disposables, glowRingMatBase);

  heroBooksSpec.forEach((b) => {
    const { group: bookGroup, frontCoverPivot, innerGlowMat } = buildInteractive3DBook(
      b.id,
      maxAnisotropy,
      brassMat,
      disposables
    );
    const basePos = new THREE.Vector3(b.x, heroShelfY, -0.92);
    const baseRot = new THREE.Euler(0, b.rotY, 0);
    bookGroup.position.copy(basePos);
    bookGroup.rotation.copy(baseRot);
    scene.add(bookGroup);

    // Subtle shelf-level hover glow pad (frost-cyan glow under Chronicles of Winter!)
    const glowMat = glowRingMatBase.clone();
    if (b.id === 'winter') glowMat.color.setHex(0x38bdf8);
    track(disposables, glowMat);
    const glowPad = new THREE.Mesh(
      track(disposables, new THREE.PlaneGeometry(1.06, 0.56)),
      glowMat
    );
    glowPad.rotation.x = -Math.PI / 2;
    glowPad.position.set(0, 0.015, 0.04);
    bookGroup.add(glowPad);

    // Simplified proxy hit box for responsive mobile/mouse raycasting (no adjacent overlap!)
    const hitGeo = track(disposables, new THREE.BoxGeometry(1.06, 1.56, 0.52));
    const hitMesh = new THREE.Mesh(hitGeo, invisibleHitMat);
    hitMesh.position.set(0, 0.74, 0.06);
    hitMesh.layers.set(1);
    bookGroup.add(hitMesh);

    const meta: InteractiveTargetMeta = {
      kind: 'book',
      id: b.id,
      label: b.label,
      subtitle: b.subtitle,
      basePos,
      baseRot,
      group: bookGroup,
      hitMesh,
      hoverAmount: 0,
      accentMesh: glowPad,
      frontCoverPivot,
      innerGlowMat,
    };
    hitMesh.userData.meta = meta;
    interactives.push(meta);
  });

  // --- 2 INTERACTIVE 3D PROJECT SCROLLS (Lower Shelf: top surface y = 0.64) ---
  const scrollShelfY = 0.64;

  // Decorative wooden cradle chocks holding each scroll flush on the shelf
  const chockGeo = track(disposables, new THREE.BoxGeometry(0.14, 0.12, 0.62));
  const scrollItemsSpec = [
    {
      scrollIndex: 0,
      scrollNumber: '01',
      title: 'Creama & Quill',
      label: 'Creama & Quill Translator',
      subtitle: 'Live Project Scroll',
      x: -1.42,
      isComingSoon: false,
    },
    {
      scrollIndex: 1,
      scrollNumber: '02',
      title: 'Chat App',
      label: 'Chat App',
      subtitle: 'Under Construction · Coming Soon',
      x: 1.42,
      isComingSoon: true,
    },
  ];

  scrollItemsSpec.forEach((s) => {
    // Pair of wooden cradle rests on the shelf
    [-0.56, 0.56].forEach((cx) => {
      const chock = new THREE.Mesh(chockGeo, darkWoodMat);
      chock.position.set(s.x + cx, scrollShelfY + 0.06, -0.88);
      chock.castShadow = true;
      scene.add(chock);
    });

    const scrollGroup = buildInteractive3DScroll(
      s.scrollNumber,
      s.title,
      s.isComingSoon,
      maxAnisotropy,
      darkWoodMat,
      brassMat,
      disposables
    );
    const basePos = new THREE.Vector3(s.x, scrollShelfY + 0.06, -0.88);
    const baseRot = new THREE.Euler(0, 0, 0);
    scrollGroup.position.copy(basePos);
    scrollGroup.rotation.copy(baseRot);
    scene.add(scrollGroup);

    const glowMat = glowRingMatBase.clone();
    track(disposables, glowMat);
    const glowPad = new THREE.Mesh(
      track(disposables, new THREE.PlaneGeometry(2.35, 0.68)),
      glowMat
    );
    glowPad.rotation.x = -Math.PI / 2;
    glowPad.position.set(0, -0.04, 0.04);
    scrollGroup.add(glowPad);

    const hitGeo = track(disposables, new THREE.BoxGeometry(2.45, 0.72, 0.72));
    const hitMesh = new THREE.Mesh(hitGeo, invisibleHitMat);
    hitMesh.position.set(0, 0.22, 0.06);
    hitMesh.layers.set(1);
    scrollGroup.add(hitMesh);

    const meta: InteractiveTargetMeta = {
      kind: 'scroll',
      id: 'scrolls',
      scrollIndex: s.scrollIndex,
      label: s.label,
      subtitle: s.subtitle,
      basePos,
      baseRot,
      group: scrollGroup,
      hitMesh,
      hoverAmount: 0,
      accentMesh: glowPad,
    };
    hitMesh.userData.meta = meta;
    interactives.push(meta);
  });

  // Soft sunlit floor carpet runner in front of the main bookcase
  const rugGeo = track(disposables, new THREE.PlaneGeometry(8.6, 4.2));
  const rugCanvas = document.createElement('canvas');
  rugCanvas.width = 512;
  rugCanvas.height = 256;
  const rctx = rugCanvas.getContext('2d')!;
  rctx.fillStyle = '#7C3E24';
  rctx.fillRect(0, 0, 512, 256);
  rctx.strokeStyle = '#E6B86A';
  rctx.lineWidth = 10;
  rctx.strokeRect(18, 18, 476, 220);
  rctx.strokeStyle = '#C9963F';
  rctx.lineWidth = 3;
  rctx.strokeRect(36, 36, 440, 184);
  rctx.fillStyle = 'rgba(230, 184, 106, 0.14)';
  rctx.fillRect(72, 62, 368, 132);
  const rugTex = track(disposables, new THREE.CanvasTexture(rugCanvas));
  rugTex.colorSpace = THREE.SRGBColorSpace;
  rugTex.anisotropy = maxAnisotropy;
  const rugMat = track(
    disposables,
    new THREE.MeshLambertMaterial({
      map: rugTex,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  const rug = new THREE.Mesh(rugGeo, rugMat);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, 0.02, 1.35);
  rug.receiveShadow = true;
  scene.add(rug);

  // Easter Egg: Interactive 3D Brass Light Switch Board on left upright column beneath the banker's lamp
  const {
    group: switchGroup,
    lever: switchLever,
    pilotMat: switchPilotMat,
  } = buildLightSwitchBoard(darkWoodMat, brassMat, disposables);
  const switchBasePos = new THREE.Vector3(-3.15, 2.75, -0.44);
  const switchBaseRot = new THREE.Euler(0, 0, 0);
  switchGroup.position.copy(switchBasePos);
  scene.add(switchGroup);

  const switchHitGeo = track(disposables, new THREE.BoxGeometry(0.76, 0.96, 0.44));
  const switchHitMesh = new THREE.Mesh(switchHitGeo, invisibleHitMat);
  switchHitMesh.position.set(0, 0, 0.14);
  switchHitMesh.layers.set(1);
  switchGroup.add(switchHitMesh);

  const switchMeta: InteractiveTargetMeta = {
    kind: 'switch',
    id: 'light-switch',
    label: 'Light Switch',
    subtitle: 'Flip room lights on/off',
    basePos: switchBasePos,
    baseRot: switchBaseRot,
    group: switchGroup,
    hitMesh: switchHitMesh,
    hoverAmount: 0,
  };
  switchHitMesh.userData.meta = switchMeta;
  interactives.push(switchMeta);

  return {
    disposables,
    interactives,
    globePivot,
    switchLever,
    switchPilotMat,
    lampShadeMat,
    lampBulbMat,
    lampHaloSprite,
  };
}
