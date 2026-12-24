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
  tex.anisotropy = Math.min(Math.max(maxAnisotropy, 1), 8);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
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

  for (let y = 0; y < 512; y += 3) {
    const wave = Math.sin(y * 0.048) * 0.5 + 0.5;
    ctx.fillStyle = wave > 0.55 ? highlightHex : grainHex;
    ctx.globalAlpha = 0.08 + wave * 0.1;
    ctx.fillRect(0, y, 512, 3);
  }

  ctx.globalAlpha = 0.2;
  ctx.strokeStyle = grainHex;
  for (let i = 0; i < 32; i++) {
    const startY = (i / 32) * 512;
    ctx.lineWidth = 1.2 + (i % 3) * 0.7;
    ctx.beginPath();
    ctx.moveTo(0, startY);
    for (let x = 0; x <= 512; x += 48) {
      const offset = Math.sin(x * 0.016 + i * 0.9) * 6;
      ctx.lineTo(x, startY + offset);
    }
    ctx.stroke();
  }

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

      ctx.globalAlpha = 0.16;
      ctx.fillStyle = '#4A2B13';
      for (let g = 8; g < plankH; g += 10) {
        ctx.fillRect(x, y + g, 256, 1.5);
      }
      ctx.globalAlpha = 1;

      ctx.strokeStyle = '#533016';
      ctx.lineWidth = 2.5;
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

  ctx.fillStyle = 'rgba(138, 96, 52, 0.05)';
  for (let x = 0; x < 512; x += 48) {
    ctx.fillRect(x, 0, 20, 512);
  }

  return finalizeTexture(canvas, maxAnisotropy, true, 3, 2);
}

export function createPageEdgesTexture(
  maxAnisotropy: number,
  tint = '#FBF6E8',
  lineTint = '#C5B692'
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 256);
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, 128, 256);
  ctx.fillStyle = lineTint;
  for (let x = 4; x < 128; x += 6) {
    ctx.fillRect(x, 0, 2, 256);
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
  isWinter?: boolean;
}

export function createBookCoverTexture(
  maxAnisotropy: number,
  opts: BookCoverOptions
): THREE.CanvasTexture {
  // 2x supersampled high-DPI cover canvas (1024x1408) so typography stays razor-sharp even zoomed close
  const [canvas, ctx] = makeCanvas(1024, 1408);

  const grad = ctx.createLinearGradient(0, 0, 1024, 1408);
  grad.addColorStop(0, opts.bgTop);
  grad.addColorStop(1, opts.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1408);

  ctx.save();
  ctx.scale(2, 2);

  if (opts.isWinter) {
    const vig = ctx.createRadialGradient(256, 340, 40, 256, 352, 420);
    vig.addColorStop(0, 'rgba(186,230,253,0.32)');
    vig.addColorStop(0.55, 'rgba(56,189,248,0.12)');
    vig.addColorStop(1, 'rgba(2,12,27,0.58)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 512, 704);

    // Subtle crisp frost crystal stars across dark navy cover
    ctx.fillStyle = 'rgba(224,242,254,0.65)';
    const stars = [
      [78, 86, 4], [430, 92, 3.5], [104, 520, 3], [412, 510, 4],
      [68, 300, 2.5], [446, 318, 2.5], [160, 170, 2.5], [358, 166, 2.5],
      [256, 540, 3.5], [190, 560, 2], [326, 558, 2],
    ];
    stars.forEach(([sx, sy, r]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Ornate geometric crystal snowflake above the title card
    ctx.save();
    ctx.translate(256, 176);
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let a = 0; a < 6; a++) {
      ctx.save();
      ctx.rotate((a * Math.PI) / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -34);
      ctx.moveTo(0, -20);
      ctx.lineTo(-9, -29);
      ctx.moveTo(0, -20);
      ctx.lineTo(9, -29);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#E0F2FE';
    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (opts.isAged) {
    const vig = ctx.createRadialGradient(256, 352, 80, 256, 352, 420);
    vig.addColorStop(0, 'rgba(255,244,220,0.18)');
    vig.addColorStop(1, 'rgba(72,40,14,0.38)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 512, 704);
  } else {
    ctx.fillStyle = 'rgba(2,132,199,0.12)';
    for (let y = 32; y < 680; y += 36) {
      for (let x = 32; x < 480; x += 36) {
        ctx.beginPath();
        ctx.arc(x, y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  ctx.strokeStyle = opts.borderColor;
  ctx.lineWidth = 12;
  ctx.strokeRect(22, 22, 468, 660);

  ctx.strokeStyle = opts.accentColor;
  ctx.globalAlpha = 0.72;
  ctx.lineWidth = 3;
  ctx.strokeRect(38, 38, 436, 628);
  ctx.globalAlpha = 1;

  // Ornate geometric crystal snowflake above the title card (for winter cover)
  ctx.fillStyle = opts.accentColor;
  ctx.font = '800 30px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(opts.labelTop, 256, opts.isWinter ? 94 : 112);

  ctx.strokeStyle = opts.accentColor;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(110, opts.isWinter ? 118 : 138);
  ctx.lineTo(402, opts.isWinter ? 118 : 138);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = opts.cardBg;
  ctx.strokeStyle = opts.borderColor;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(54, opts.isWinter ? 216 : 206, 404, opts.isWinter ? 262 : 268, 26);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = opts.accentColor;
  ctx.font = '800 25px "JetBrains Mono", monospace';
  ctx.fillText(opts.subtitle.toUpperCase(), 256, opts.isWinter ? 276 : 272);

  ctx.fillStyle = opts.titleColor;
  if (opts.isHandwritten) {
    ctx.font = 'bold 82px "Caveat", cursive';
  } else if (opts.isWinter) {
    ctx.font = '800 50px "Plus Jakarta Sans", sans-serif';
  } else {
    ctx.font = '800 62px "Plus Jakarta Sans", sans-serif';
  }
  const words = opts.title.split(' ');
  if (words.length >= 2 && opts.title.length > 10) {
    ctx.fillText(words[0], 256, opts.isWinter ? 352 : 350);
    ctx.fillText(words.slice(1).join(' '), 256, opts.isWinter ? 414 : 416);
  } else {
    ctx.fillText(opts.title, 256, 382);
  }

  ctx.strokeStyle = opts.accentColor;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(148, 444);
  ctx.quadraticCurveTo(256, 462, 364, 440);
  ctx.stroke();

  ctx.fillStyle = opts.isWinter ? '#E0F2FE' : opts.titleColor;
  ctx.font = '800 27px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.footer, 256, 592);

  ctx.fillStyle = opts.accentColor;
  ctx.font = '800 23px "JetBrains Mono", monospace';
  ctx.fillText('OPEN ↗', 256, 632);

  ctx.restore();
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
  const [canvas, ctx] = makeCanvas(256, 1024);
  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, bgBottom);
  grad.addColorStop(0.5, bgTop);
  grad.addColorStop(1, bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 1024);

  ctx.fillStyle = bandColor;
  [108, 148, 864, 904].forEach((y) => ctx.fillRect(16, y, 224, 16));

  ctx.save();
  ctx.translate(128, 512);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = textColor;
  ctx.font = '800 62px "Plus Jakarta Sans", sans-serif';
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
  const [canvas, ctx] = makeCanvas(1024, 512);
  const grad = ctx.createLinearGradient(0, 0, 1024, 0);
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
  ctx.fillRect(0, 0, 1024, 512);

  // Fine parchment fibers across length
  ctx.fillStyle = isComingSoon ? 'rgba(146,64,14,0.08)' : 'rgba(124,77,37,0.08)';
  for (let i = 0; i < 64; i++) {
    const y = (i * 23) % 512;
    ctx.fillRect(0, y, 1024, 2);
  }

  // Decorative dark trim stripes near both scroll ends
  ctx.fillStyle = isComingSoon ? '#92400E' : '#7C4D25';
  ctx.fillRect(0, 28, 1024, 12);
  ctx.fillRect(0, 472, 1024, 12);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createScrollLabelTexture(
  maxAnisotropy: number,
  scrollNumber: string,
  title: string,
  isComingSoon = false
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 224);
  ctx.fillStyle = isComingSoon ? '#451A03' : '#3E2416';
  ctx.fillRect(0, 0, 1024, 224);

  if (isComingSoon) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 1024, 28);
    ctx.rect(0, 196, 1024, 28);
    ctx.clip();
    for (let x = -64; x < 1088; x += 56) {
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(x, 0, 28, 224);
      ctx.fillStyle = '#2B1810';
      ctx.fillRect(x + 28, 0, 28, 224);
    }
    ctx.restore();
  } else {
    ctx.fillStyle = '#C89B54';
    ctx.fillRect(0, 12, 1024, 10);
    ctx.fillRect(0, 202, 1024, 10);
  }

  ctx.fillStyle = isComingSoon ? '#FEF08A' : '#FAF0DC';
  ctx.font = '800 72px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${scrollNumber} · ${title}`, 512, 112);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createBrassPlaqueTexture(
  maxAnisotropy: number,
  text: string
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 192);
  const grad = ctx.createLinearGradient(0, 0, 0, 192);
  grad.addColorStop(0, '#F7DC9A');
  grad.addColorStop(0.45, '#D4A146');
  grad.addColorStop(0.55, '#C48D32');
  grad.addColorStop(1, '#845916');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 192);

  // Subtle horizontal brushed-brass grain
  ctx.fillStyle = 'rgba(255, 248, 220, 0.08)';
  for (let y = 0; y < 192; y += 6) {
    ctx.fillRect(0, y, 1024, 2);
  }

  ctx.strokeStyle = '#4A2E09';
  ctx.lineWidth = 12;
  ctx.strokeRect(12, 12, 1000, 168);

  ctx.strokeStyle = 'rgba(255, 244, 198, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, 976, 144);

  // Corner rivets with bright highlight dot
  [
    [48, 48],
    [976, 48],
    [48, 144],
    [976, 144],
  ].forEach(([cx, cy]) => {
    ctx.fillStyle = '#4A2E09';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FDE68A';
    ctx.beginPath();
    ctx.arc(cx - 2.5, cy - 2.5, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#241307';
  ctx.font = '800 64px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 512, 98);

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
