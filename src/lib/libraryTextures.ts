import * as THREE from 'three';

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  isColor = true,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = maxAnisotropy;
  if (repeatX > 1 || repeatY > 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createWoodTexture(
  maxAnisotropy: number,
  baseHex = '#6D4325',
  grainHex = '#482914',
  highlightHex = '#8A5A35',
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle horizontal wood streaks
  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.045) * 0.5 + 0.5;
    ctx.fillStyle = wave > 0.55 ? highlightHex : grainHex;
    ctx.globalAlpha = 0.08 + wave * 0.1;
    ctx.fillRect(0, y, 512, 2);
  }

  // Organic curved grain fibers
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = grainHex;
  for (let i = 0; i < 42; i++) {
    const startY = (i / 42) * 512;
    ctx.lineWidth = 1 + (i % 3) * 0.7;
    ctx.beginPath();
    ctx.moveTo(0, startY);
    for (let x = 0; x <= 512; x += 32) {
      const offset = Math.sin(x * 0.015 + i * 0.9) * 5 + Math.cos(x * 0.032 - i * 0.5) * 2.5;
      ctx.lineTo(x, startY + offset);
    }
    ctx.stroke();
  }

  // Soft plank highlight seam
  ctx.globalAlpha = 0.14;
  ctx.fillStyle = highlightHex;
  for (let p = 0; p < 512; p += 128) {
    ctx.fillRect(0, p, 512, 3);
  }
  ctx.globalAlpha = 1;

  return finalizeTexture(canvas, maxAnisotropy, true, repeatX, repeatY);
}

export function createFloorWoodTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#A4754B';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  const tones = ['#9B6E46', '#B08055', '#8E623D', '#A6784E', '#B5875C'];
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 128;
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      ctx.fillStyle = tones[(row * 3 + col + 4) % tones.length];
      ctx.fillRect(x, y, 256, plankH);

      ctx.globalAlpha = 0.15;
      ctx.fillStyle = '#4A2B13';
      for (let g = 4; g < plankH; g += 6) {
        ctx.fillRect(x, y + g, 256, 1.5);
      }
      ctx.globalAlpha = 1;

      ctx.strokeStyle = '#5C371C';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, 256, plankH);
    }
  }

  return finalizeTexture(canvas, maxAnisotropy, true, 5, 5);
}

export function createPlasterWallTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#F5EBDC');
  grad.addColorStop(0.55, '#EFE1CB');
  grad.addColorStop(1, '#E3CEAF');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Delicate cream wallpaper paneling vertical stripes
  ctx.fillStyle = 'rgba(138, 96, 52, 0.045)';
  for (let x = 0; x < 512; x += 32) {
    ctx.fillRect(x, 0, 12, 512);
  }

  // Subtle paper/plaster speckles
  for (let i = 0; i < 650; i++) {
    const x = (i * 97) % 512;
    const y = (i * 193) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(110,75,40,0.06)';
    ctx.fillRect(x, y, 2, 2);
  }

  return finalizeTexture(canvas, maxAnisotropy, true, 3, 2);
}

export function createPageEdgesTexture(
  maxAnisotropy: number,
  tint = '#FBF6E8',
  lineTint = '#CFC2A3'
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 256);
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, 128, 256);
  ctx.fillStyle = lineTint;
  for (let x = 2; x < 128; x += 4) {
    ctx.fillRect(x, 0, 1.5, 256);
  }
  return finalizeTexture(canvas, maxAnisotropy, true);
}

export interface BookCoverOptions {
  bgTop: string;
  bgBottom: string;
  borderColor: string;
  labelTop: string;
  title: string;
  subtitle: string;
  footer: string;
  accentColor: string;
  cardBg: string;
  titleColor: string;
  isHandwritten?: boolean;
  isAged?: boolean;
}

export function createBookCoverTexture(
  maxAnisotropy: number,
  opts: BookCoverOptions
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 704);

  const grad = ctx.createLinearGradient(0, 0, 512, 704);
  grad.addColorStop(0, opts.bgTop);
  grad.addColorStop(1, opts.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 704);

  // Subtle dot grid or aged vignette
  if (opts.isAged) {
    const vig = ctx.createRadialGradient(256, 352, 80, 256, 352, 420);
    vig.addColorStop(0, 'rgba(255,244,220,0.2)');
    vig.addColorStop(1, 'rgba(72,40,14,0.34)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 512, 704);
  } else {
    ctx.fillStyle = 'rgba(2,132,199,0.1)';
    for (let y = 32; y < 680; y += 28) {
      for (let x = 32; x < 480; x += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Outer inlaid border frame
  ctx.strokeStyle = opts.borderColor;
  ctx.lineWidth = 10;
  ctx.strokeRect(22, 22, 468, 660);

  ctx.strokeStyle = opts.accentColor;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(38, 38, 436, 628);
  ctx.globalAlpha = 1;

  // Top label
  ctx.fillStyle = opts.accentColor;
  ctx.font = 'bold 26px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(opts.labelTop, 256, 108);

  // Decorative top rule
  ctx.strokeStyle = opts.accentColor;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(116, 134);
  ctx.lineTo(396, 134);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Center title plaque
  ctx.fillStyle = opts.cardBg;
  ctx.strokeStyle = opts.borderColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(58, 210, 396, 260, 26);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = opts.accentColor;
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText(opts.subtitle.toUpperCase(), 256, 274);

  ctx.fillStyle = opts.titleColor;
  if (opts.isHandwritten) {
    ctx.font = 'bold 76px "Caveat", cursive';
  } else {
    ctx.font = '800 58px "Plus Jakarta Sans", sans-serif';
  }
  const words = opts.title.split(' ');
  if (words.length >= 2 && opts.title.length > 10) {
    ctx.fillText(words[0], 256, 352);
    ctx.fillText(words.slice(1).join(' '), 256, 414);
  } else {
    ctx.fillText(opts.title, 256, 382);
  }

  // Hand-drawn swoosh under title
  ctx.strokeStyle = opts.accentColor;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(148, 438);
  ctx.quadraticCurveTo(256, 456, 364, 434);
  ctx.stroke();

  // Footer
  ctx.fillStyle = opts.titleColor;
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.footer, 256, 594);

  ctx.fillStyle = opts.accentColor;
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText('OPEN ↗', 256, 632);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createBookSpineTexture(
  maxAnisotropy: number,
  bgTop: string,
  bgBottom: string,
  bandColor: string,
  textColor: string,
  title: string
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(160, 704);
  const grad = ctx.createLinearGradient(0, 0, 160, 0);
  grad.addColorStop(0, bgBottom);
  grad.addColorStop(0.5, bgTop);
  grad.addColorStop(1, bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 160, 704);

  // Horizontal decorative gold/brass bands
  ctx.fillStyle = bandColor;
  const bands = [76, 102, 596, 622];
  bands.forEach((y) => ctx.fillRect(10, y, 140, 10));

  // Vertical title text
  ctx.save();
  ctx.translate(80, 352);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = textColor;
  ctx.font = '800 38px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.toUpperCase(), 0, 0);
  ctx.restore();

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createScrollParchmentTexture(
  maxAnisotropy: number,
  isComingSoon = false
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 256);
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  if (isComingSoon) {
    grad.addColorStop(0, '#E9C46A');
    grad.addColorStop(0.28, '#FEF9C3');
    grad.addColorStop(0.55, '#FDE68A');
    grad.addColorStop(0.82, '#FEF3C7');
    grad.addColorStop(1, '#E9C46A');
  } else {
    grad.addColorStop(0, '#CEAB78');
    grad.addColorStop(0.25, '#FAF2E1');
    grad.addColorStop(0.55, '#EFE0C1');
    grad.addColorStop(0.8, '#F6EAD2');
    grad.addColorStop(1, '#CEAB78');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle parchment fibers across length
  ctx.fillStyle = isComingSoon ? 'rgba(146,64,14,0.08)' : 'rgba(124,77,37,0.08)';
  for (let i = 0; i < 42; i++) {
    const y = (i * 19) % 256;
    ctx.fillRect(0, y, 512, 1.5);
  }

  // Decorative dark trim stripes near both scroll ends (v=0..1 maps to cylinder ends)
  ctx.fillStyle = isComingSoon ? '#92400E' : '#7C4D25';
  ctx.fillRect(0, 14, 512, 6);
  ctx.fillRect(0, 236, 512, 6);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createScrollLabelTexture(
  maxAnisotropy: number,
  scrollNumber: string,
  title: string,
  isComingSoon = false
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 112);
  ctx.fillStyle = isComingSoon ? '#451A03' : '#3E2416';
  ctx.fillRect(0, 0, 512, 112);

  if (isComingSoon) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 512, 14);
    ctx.rect(0, 98, 512, 14);
    ctx.clip();
    for (let x = -32; x < 544; x += 28) {
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(x, 0, 14, 112);
      ctx.fillStyle = '#2B1810';
      ctx.fillRect(x + 14, 0, 14, 112);
    }
    ctx.restore();
  } else {
    ctx.fillStyle = '#C89B54';
    ctx.fillRect(0, 6, 512, 5);
    ctx.fillRect(0, 101, 512, 5);
  }

  ctx.fillStyle = isComingSoon ? '#FEF08A' : '#FAF0DC';
  ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${scrollNumber} · ${title}`, 256, 56);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createBrassPlaqueTexture(
  maxAnisotropy: number,
  text: string
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 96);
  const grad = ctx.createLinearGradient(0, 0, 0, 96);
  grad.addColorStop(0, '#F3D28B');
  grad.addColorStop(0.5, '#C9963F');
  grad.addColorStop(1, '#8E621C');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 96);

  ctx.strokeStyle = '#53350D';
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 500, 84);

  // Corner rivets
  ctx.fillStyle = '#53350D';
  [
    [24, 24],
    [488, 24],
    [24, 72],
    [488, 72],
  ].forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#2B170A';
  ctx.font = '800 32px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 48);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createRadialGlowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(64, 64);
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 244, 198, 1)');
  grad.addColorStop(0.35, 'rgba(255, 224, 140, 0.55)');
  grad.addColorStop(1, 'rgba(255, 224, 140, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 120);
  grad.addColorStop(0, 'rgba(42, 22, 10, 0.48)');
  grad.addColorStop(0.55, 'rgba(42, 22, 10, 0.2)');
  grad.addColorStop(1, 'rgba(42, 22, 10, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
