import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createBookCoverTexture, createRadialGlowTexture } from '../lib/libraryTextures';

interface ChroniclesOfWinterSceneProps {
  onBlastComplete: () => void;
  onExitEarly: () => void;
}

const TELEPORT_END = 11.2; // >10s multi-frame extreme teleportation
const FOREST_APPROACH_START = 12.0;
const CHARGE_START = 19.35;
const BLAST_START = 20.0;
const TOTAL_DURATION = 20.18; // Instant snap-back right on blast impact!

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

function createSoftSnowflakeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.45, 'rgba(224,242,254,0.85)');
  grad.addColorStop(1, 'rgba(186,230,253,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createInnerFrostPageTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 720;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(256, 340, 24, 256, 360, 420);
  grad.addColorStop(0, '#E0F2FE');
  grad.addColorStop(0.28, '#38BDF8');
  grad.addColorStop(0.62, '#0C4A6E');
  grad.addColorStop(1, '#082F49');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 720);

  // Subtle parchment-rune outer frame
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.85)';
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, 464, 672);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, 428, 636);

  // Concentric glowing portal sigil
  ctx.save();
  ctx.translate(256, 340);
  ctx.strokeStyle = 'rgba(240, 249, 255, 0.88)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 148, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 2.5;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.arc(0, 0, 118, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // 6-point crystal star inside sigil
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 146, Math.sin(a) * 146);
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.9)';
    ctx.lineWidth = 4;
    ctx.stroke();

    const bx = Math.cos(a) * 86;
    const by = Math.sin(a) * 86;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a + side * 0.72) * 34, by + Math.sin(a + side * 0.72) * 34);
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createInnerCoverLiningTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 720;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 512, 720);
  grad.addColorStop(0, '#0F2544');
  grad.addColorStop(1, '#061124');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 720);

  ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
  ctx.lineWidth = 6;
  ctx.strokeRect(26, 26, 460, 668);
  ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, 428, 636);

  // Subtle corner filigree triangles
  ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
  [
    [26, 26, 1, 1],
    [486, 26, -1, 1],
    [26, 694, 1, -1],
    [486, 694, -1, -1],
  ].forEach(([x, y, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + sx * 42, y);
    ctx.lineTo(x, y + sy * 42);
    ctx.closePath();
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createRealityFlashLabel(t: number): { label: string; tint: string; mode: number } | null {
  // Multi-frame rapid glitch snapshots between 8.0s and 10.2s
  if (t < 8.0 || t >= 10.25) return null;
  const local = t - 8.0;
  if (local < 0.55) return { label: 'REALM LOCK · 01', tint: 'rgba(14, 165, 233, 0.38)', mode: 1 };
  if (local < 0.92) return { label: 'COORDS · 68°N 14°E', tint: 'rgba(99, 102, 241, 0.42)', mode: 2 };
  if (local < 1.24) return { label: 'BLIZZARD RIFT', tint: 'rgba(224, 242, 254, 0.5)', mode: 3 };
  if (local < 1.52) return { label: 'PRESENCE DETECTED', tint: 'rgba(6, 182, 212, 0.48)', mode: 4 };
  if (local < 1.78) return { label: 'BREACH IMMINENT', tint: 'rgba(240, 249, 255, 0.62)', mode: 5 };
  if (local < 2.02) return { label: 'SIGNAL ZERO', tint: 'rgba(15, 23, 42, 0.55)', mode: 2 };
  return { label: 'ENTERING WINTER', tint: 'rgba(255, 255, 255, 0.85)', mode: 5 };
}

function createScarredSnowGeometry(
  radius: number,
  widthSegments: number,
  heightSegments: number,
  seed: number,
  distortion: number
): THREE.SphereGeometry {
  const geo = new THREE.SphereGeometry(radius, widthSegments, heightSegments);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const n1 = Math.sin(x * 4.3 + seed) * Math.cos(y * 3.9 + seed * 1.7);
    const n2 = Math.sin(z * 5.2 - y * 2.7 + seed * 0.6);
    const ridge = (n1 * 0.6 + n2 * 0.4) * distortion;
    const scale = 1 + ridge;
    pos.setXYZ(i, x * scale, y * (1 + ridge * 0.7), z * scale);
  }
  geo.computeVertexNormals();
  return geo;
}

class WinterAudioEngine {
  ctx: AudioContext | null = null;
  master: GainNode | null = null;
  windGain: GainNode | null = null;
  windFilter: BiquadFilterNode | null = null;
  droneOscA: OscillatorNode | null = null;
  droneOscB: OscillatorNode | null = null;
  droneFilter: BiquadFilterNode | null = null;
  droneGain: GainNode | null = null;
  choirOscs: OscillatorNode[] = [];
  choirGain: GainNode | null = null;
  choirFilter: BiquadFilterNode | null = null;
  muted = false;
  lastHeartbeatAt = -1;
  lastFlashLabel = '';
  lastStepIndex = -1;
  chargePlayed = false;
  blastPlayed = false;
  lastScreechAt = -1;

  start() {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      this.ctx = ctx;

      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.56;
      master.connect(ctx.destination);
      this.master = master;

      // White noise buffer for haunted howling wind & whispers
      const bufSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      const windSrc = ctx.createBufferSource();
      windSrc.buffer = noiseBuf;
      windSrc.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 310;
      windFilter.Q.value = 3.2;

      const windGain = ctx.createGain();
      windGain.gain.value = 0.08;

      windSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(master);
      windSrc.start();

      this.windFilter = windFilter;
      this.windGain = windGain;

      // Deep beating horror sub-bass dread drone (detuned sawtooth + triangle)
      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.value = 165;
      droneFilter.Q.value = 4.5;

      const droneGain = ctx.createGain();
      droneGain.gain.value = 0.08;

      const droneOscA = ctx.createOscillator();
      droneOscA.type = 'sawtooth';
      droneOscA.frequency.value = 41.2; // Low E1 dread rumble

      const droneOscB = ctx.createOscillator();
      droneOscB.type = 'triangle';
      droneOscB.frequency.value = 44.8; // Beating dissonance

      droneOscA.connect(droneFilter);
      droneOscB.connect(droneFilter);
      droneFilter.connect(droneGain);
      droneGain.connect(master);
      droneOscA.start();
      droneOscB.start();

      this.droneOscA = droneOscA;
      this.droneOscB = droneOscB;
      this.droneFilter = droneFilter;
      this.droneGain = droneGain;

      // Dissonant tritone/minor-second horror choir / bowed-metal cluster
      const choirFilter = ctx.createBiquadFilter();
      choirFilter.type = 'bandpass';
      choirFilter.frequency.value = 460;
      choirFilter.Q.value = 2.8;

      const choirGain = ctx.createGain();
      choirGain.gain.value = 0.01;

      const baseFreqs = [185.0, 196.0, 261.63, 370.0]; // tense minor-2nd + tritone cluster
      this.choirOscs = baseFreqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sawtooth' : 'square';
        osc.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = 0.14;
        osc.connect(g);
        g.connect(choirFilter);
        osc.start();
        return osc;
      });
      choirFilter.connect(choirGain);
      choirGain.connect(master);

      this.choirFilter = choirFilter;
      this.choirGain = choirGain;
    } catch {
      // Gracefully skip audio if blocked
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.56, this.ctx.currentTime, 0.06);
    }
  }

  update(t: number) {
    if (
      !this.ctx ||
      !this.master ||
      !this.windGain ||
      !this.windFilter ||
      !this.droneOscA ||
      !this.droneOscB ||
      !this.droneFilter ||
      !this.droneGain ||
      !this.choirGain ||
      !this.choirFilter
    ) {
      return;
    }
    const now = this.ctx.currentTime;
    if (t < TELEPORT_END) {
      // FULL-DURATION HORROR TELEPORT SOUNDSCAPE (0 -> 11.2s)
      const p = t / TELEPORT_END;
      const wobble = Math.sin(t * 7.5) * 3.8;
      this.droneOscA.frequency.setTargetAtTime(38 + p * 26 + wobble * 0.4, now, 0.05);
      this.droneOscB.frequency.setTargetAtTime(41.5 + p * 31 - wobble * 0.6, now, 0.05);
      this.droneFilter.frequency.setTargetAtTime(140 + p * 540 + Math.sin(t * 11) * 80, now, 0.06);
      this.droneGain.gain.setTargetAtTime(0.18 + p * 0.24, now, 0.08);

      // Rising dissonant horror choir / bowed metal scream across teleport
      const pitchBend = 1 + p * 0.42 + Math.sin(t * 5.3) * 0.04;
      const baseFreqs = [185.0, 196.0, 261.63, 370.0];
      this.choirOscs.forEach((osc, i) => {
        osc.frequency.setTargetAtTime(baseFreqs[i] * pitchBend + Math.sin(t * (3.1 + i)) * 9, now, 0.06);
      });
      this.choirFilter.frequency.setTargetAtTime(380 + p * 1450 + Math.sin(t * 8) * 200, now, 0.07);
      this.choirGain.gain.setTargetAtTime(0.06 + Math.pow(p, 1.15) * 0.19, now, 0.08);

      // Haunted roaring wind sweeping faster & harsher
      this.windGain.gain.setTargetAtTime(0.14 + p * 0.3, now, 0.08);
      this.windFilter.frequency.setTargetAtTime(280 + p * 1480 + Math.sin(t * 6.2) * 240, now, 0.08);

      // Accelerating horror heartbeat throughout the entire teleport
      const beatInterval = Math.max(0.28, 0.92 - p * 0.6);
      if (this.lastHeartbeatAt < 0 || t - this.lastHeartbeatAt >= beatInterval) {
        this.lastHeartbeatAt = t;
        this.playHeartbeat(0.18 + p * 0.36);
      }

      // Intermittent metallic ghost shriek echoes in mid-teleport
      if (t > 2.2 && t < 8.0 && (this.lastScreechAt < 0 || t - this.lastScreechAt > 2.1)) {
        this.lastScreechAt = t;
        this.playHorrorStinger(0.11 + p * 0.12, 0.55);
      }

      // Piercing glitch screech on every reality snapshot flash (8.0s -> 10.25s)
      const flashInfo = createRealityFlashLabel(t);
      if (flashInfo && flashInfo.label !== this.lastFlashLabel) {
        this.lastFlashLabel = flashInfo.label;
        this.playHorrorStinger(0.22, 0.24);
      }
    } else {
      // Dark oppressive forest dread undercurrent
      const approachP = Math.min(
        1,
        Math.max(0, (t - FOREST_APPROACH_START) / Math.max(0.1, CHARGE_START - FOREST_APPROACH_START))
      );
      this.droneOscA.frequency.setTargetAtTime(36 + approachP * 14, now, 0.15);
      this.droneOscB.frequency.setTargetAtTime(39.4 + approachP * 17, now, 0.15);
      this.droneFilter.frequency.setTargetAtTime(125 + approachP * 260, now, 0.15);
      this.droneGain.gain.setTargetAtTime(0.14 + approachP * 0.22, now, 0.18);

      this.choirGain.gain.setTargetAtTime(0.03 + Math.pow(approachP, 1.5) * 0.15, now, 0.18);
      this.choirFilter.frequency.setTargetAtTime(320 + approachP * 880, now, 0.18);

      this.windGain.gain.setTargetAtTime(0.24 + Math.sin(t * 0.9) * 0.06, now, 0.22);
      this.windFilter.frequency.setTargetAtTime(380 + Math.sin(t * 0.7) * 160, now, 0.22);

      // Faster dread heartbeat as snowman closes in
      const forestBeat = Math.max(0.32, 0.85 - approachP * 0.5);
      if (t < BLAST_START && t - this.lastHeartbeatAt >= forestBeat) {
        this.lastHeartbeatAt = t;
        this.playHeartbeat(0.12 + approachP * 0.34);
      }
    }

    // Heavy monstrous footsteps shaking the snow
    if (t >= FOREST_APPROACH_START && t < CHARGE_START) {
      const stepIdx = Math.floor((t - FOREST_APPROACH_START) / 0.6);
      if (stepIdx > this.lastStepIndex) {
        this.lastStepIndex = stepIdx;
        const prox = Math.min(1, (t - FOREST_APPROACH_START) / (CHARGE_START - FOREST_APPROACH_START));
        this.playThud(0.12 + prox * 0.44);
      }
    }

    if (t >= CHARGE_START && !this.chargePlayed) {
      this.chargePlayed = true;
      this.playCharge();
    }

    if (t >= BLAST_START && !this.blastPlayed) {
      this.blastPlayed = true;
      this.playBlast();
    }
  }

  playHeartbeat(volume: number) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    [0, 0.14].forEach((offset, i) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(i === 0 ? 78 : 66, now + offset);
      osc.frequency.exponentialRampToValueAtTime(28, now + offset + 0.12);
      g.gain.setValueAtTime(i === 0 ? volume : volume * 0.65, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now + offset);
      osc.stop(now + offset + 0.16);
    });
  }

  playHorrorStinger(volume: number, duration: number) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    [740, 784, 1046].forEach((freq, idx) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * (idx % 2 === 0 ? 1.24 : 0.78), now + duration);

      const flt = this.ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = 1100 + idx * 350;
      flt.Q.value = 3.5;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(volume * 0.55, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(flt);
      flt.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + duration + 0.04);
    });
  }

  playThud(volume: number) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(112, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.22);
    g.gain.setValueAtTime(volume, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  playCharge() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    // Terrifying rising distorted shriek right before the jumpscare blast
    [140, 208, 311].forEach((startFreq, i) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i === 0 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 4.8, now + 0.62);
      g.gain.setValueAtTime(0.03, now);
      g.gain.exponentialRampToValueAtTime(0.24, now + 0.58);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.67);
    });
  }

  playBlast() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    // Deep brutal shockwave boom
    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(24, now + 0.72);
    og.gain.setValueAtTime(0.85, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    osc.connect(og);
    og.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.88);

    // Explosive ice shatter noise burst
    const len = Math.floor(this.ctx.sampleRate * 0.75);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.22));
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(3400, now);
    flt.frequency.exponentialRampToValueAtTime(220, now + 0.7);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.88, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
    src.connect(flt);
    flt.connect(ng);
    ng.connect(this.master);
    src.start(now);
  }

  dispose() {
    const ctx = this.ctx;
    this.ctx = null;
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      this.windGain?.gain.setTargetAtTime(0, now, 0.03);
      this.droneGain?.gain.setTargetAtTime(0, now, 0.03);
      this.choirGain?.gain.setTargetAtTime(0, now, 0.03);
      if (this.blastPlayed) {
        // Let the explosive frost-blast boom ring out seamlessly across the instant return
        window.setTimeout(() => {
          ctx.close().catch(() => {});
        }, 950);
      } else {
        ctx.close().catch(() => {});
      }
    } catch {
      // Ignore cleanup errors
    }
  }
}

export const ChroniclesOfWinterScene: React.FC<ChroniclesOfWinterSceneProps> = ({
  onBlastComplete,
  onExitEarly,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const speedLinesRef = useRef<HTMLDivElement | null>(null);
  const glitchOverlayRef = useRef<HTMLDivElement | null>(null);
  const glitchLabelRef = useRef<HTMLSpanElement | null>(null);
  const captionRef = useRef<HTMLParagraphElement | null>(null);
  const audioRef = useRef<WinterAudioEngine | null>(null);
  const onBlastCompleteRef = useRef(onBlastComplete);
  onBlastCompleteRef.current = onBlastComplete;

  const [muted, setMuted] = useState(false);

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      audioRef.current?.setMuted(next);
      return next;
    });
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const isCoarseMobile =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;

    const audio = new WinterAudioEngine();
    audioRef.current = audio;
    audio.start();

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl && !isCoarseMobile,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isCoarseMobile ? 1.25 : 2)
    );
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 240);
    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // ==================== ACT I: PORTAL & HYPERSPACE TELEPORT SCENE ====================
    const portalScene = new THREE.Scene();
    portalScene.background = new THREE.Color(0x04091a);
    portalScene.fog = new THREE.FogExp2(0x061026, 0.025);

    const portalAmbient = new THREE.AmbientLight(0x93c5fd, 0.9);
    portalScene.add(portalAmbient);
    const portalLight = new THREE.PointLight(0x38bdf8, 12, 40, 1.4);
    portalLight.position.set(0, 0, 2);
    portalScene.add(portalLight);

    // Floating 3D enchanted book that swings open straight at the camera
    const bookGroup = new THREE.Group();
    bookGroup.position.set(0, -0.1, -3.1);
    portalScene.add(bookGroup);

    const winterCoverTex = track(
      createBookCoverTexture(4, {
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
      })
    );
    const bkW = 1.65;
    const bkH = 2.35;
    const bkD = 0.34;
    const darkNavyMat = track(new THREE.MeshLambertMaterial({ color: 0x0b1f3b }));
    const coverFaceMat = track(new THREE.MeshLambertMaterial({ map: winterCoverTex }));
    const innerLiningTex = track(createInnerCoverLiningTexture());
    const innerLiningMat = track(new THREE.MeshLambertMaterial({ map: innerLiningTex }));
    const frostPageTex = track(createInnerFrostPageTexture());
    const glowPageMat = track(
      new THREE.MeshBasicMaterial({ map: frostPageTex })
    );
    const pageEdgeMat = track(
      new THREE.MeshLambertMaterial({ color: 0xbde0fe })
    );
    const backBoard = new THREE.Mesh(track(new THREE.BoxGeometry(bkW, bkH, 0.06)), darkNavyMat);
    backBoard.position.z = -bkD / 2;
    bookGroup.add(backBoard);

    const pageCore = new THREE.Mesh(
      track(new THREE.BoxGeometry(bkW - 0.1, bkH - 0.1, bkD - 0.1)),
      [pageEdgeMat, pageEdgeMat, pageEdgeMat, pageEdgeMat, glowPageMat, pageEdgeMat]
    );
    bookGroup.add(pageCore);

    const portalCoverPivot = new THREE.Group();
    portalCoverPivot.position.set(-bkW / 2, 0, bkD / 2);
    bookGroup.add(portalCoverPivot);

    const frontBoard = new THREE.Mesh(
      track(new THREE.BoxGeometry(bkW, bkH, 0.06)),
      [darkNavyMat, darkNavyMat, darkNavyMat, darkNavyMat, coverFaceMat, innerLiningMat]
    );
    frontBoard.position.set(bkW / 2, 0, 0);
    portalCoverPivot.add(frontBoard);

    // Bursting flutter pages rising out of the open tome (framed outward so center vortex stays crystal clear)
    const pageFlutters: Array<{ mesh: THREE.Mesh; speed: number; offset: number; angle: number }> = [];
    const flutterGeo = track(new THREE.PlaneGeometry(0.28, 0.38));
    const flutterMat = track(
      new THREE.MeshBasicMaterial({
        map: frostPageTex,
        color: 0xe0f2fe,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
      })
    );
    const flutterCount = isCoarseMobile ? 8 : 14;
    for (let i = 0; i < flutterCount; i++) {
      const m = new THREE.Mesh(flutterGeo, flutterMat);
      m.position.set((Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 1.1, -2.5);
      m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      portalScene.add(m);
      pageFlutters.push({
        mesh: m,
        speed: 1.4 + Math.random() * 2.0,
        offset: i * 0.38,
        angle: (i / flutterCount) * Math.PI * 2,
      });
    }

    // Concentric spinning geometric frost rune & portal tunnel rings
    const portalRings: Array<{ mesh: THREE.Mesh; baseZ: number; rotSpeed: number }> = [];
    const ringColors = [0x38bdf8, 0x818cf8, 0xe0f2fe, 0x06b6d4, 0xc084fc];
    const ringCount = isCoarseMobile ? 10 : 16;
    for (let i = 0; i < ringCount; i++) {
      const radius = 1.85 + (i % 3) * 0.55;
      const geo = track(
        i % 2 === 0
          ? new THREE.TorusGeometry(radius, 0.055, 10, 6)
          : new THREE.TorusGeometry(radius + 0.35, 0.04, 10, 32)
      );
      const mat = track(
        new THREE.MeshBasicMaterial({
          color: ringColors[i % ringColors.length],
          transparent: true,
          opacity: 0.78,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      const baseZ = -4 - i * 4.5;
      mesh.position.z = baseZ;
      portalScene.add(mesh);
      portalRings.push({ mesh, baseZ, rotSpeed: (i % 2 === 0 ? 1 : -1) * (1.2 + (i % 4) * 0.5) });
    }

    // High-speed crystalline hyperspace tunnel stars & frost streaks
    const warpCount = isCoarseMobile ? 190 : 520;
    const warpPositions = new Float32Array(warpCount * 3);
    const warpColors = new Float32Array(warpCount * 3);
    const cPalette = [
      new THREE.Color(0xe0f2fe),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x818cf8),
      new THREE.Color(0xffffff),
    ];
    for (let i = 0; i < warpCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 1.2 + Math.random() * 14;
      warpPositions[i * 3] = Math.cos(ang) * rad;
      warpPositions[i * 3 + 1] = Math.sin(ang) * rad;
      warpPositions[i * 3 + 2] = -Math.random() * 85;
      const c = cPalette[i % cPalette.length];
      warpColors[i * 3] = c.r;
      warpColors[i * 3 + 1] = c.g;
      warpColors[i * 3 + 2] = c.b;
    }
    const warpGeo = track(new THREE.BufferGeometry());
    warpGeo.setAttribute('position', new THREE.BufferAttribute(warpPositions, 3));
    warpGeo.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));
    const glowTex = track(createRadialGlowTexture());
    const warpMat = track(
      new THREE.PointsMaterial({
        size: 0.42,
        map: glowTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const warpStars = new THREE.Points(warpGeo, warpMat);
    portalScene.add(warpStars);

    // Portal glow halo right in the center
    const coreHalo = new THREE.Sprite(
      track(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: 0xbae6fd,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    coreHalo.position.set(0, 0, -5);
    coreHalo.scale.set(9, 9, 1);
    portalScene.add(coreHalo);

    // ==================== ACT II: ENDLESS 3D WINTER FOREST & SNOWMAN ====================
    const forestScene = new THREE.Scene();
    forestScene.background = new THREE.Color(0x0d1c33);
    forestScene.fog = new THREE.FogExp2(0x162b4a, 0.036);

    const fHemi = new THREE.HemisphereLight(0xbde0fe, 0x1e3a5f, 1.05);
    forestScene.add(fHemi);

    const moonLight = new THREE.DirectionalLight(0xdbeafe, 1.25);
    moonLight.position.set(-14, 24, -45);
    forestScene.add(moonLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.45);
    fillLight.position.set(8, 12, 16);
    forestScene.add(fillLight);

    // Bright pale moon + halo perched right above the endless pine avenue
    const moonMesh = new THREE.Mesh(
      track(new THREE.SphereGeometry(5.2, 24, 20)),
      track(new THREE.MeshBasicMaterial({ color: 0xf0f9ff, fog: false }))
    );
    moonMesh.position.set(0, 22, -78);
    forestScene.add(moonMesh);

    const moonHalo = new THREE.Sprite(
      track(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: 0x7dd3fc,
          transparent: true,
          opacity: 0.65,
          depthWrite: false,
          fog: false,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    moonHalo.position.set(0, 22, -79);
    moonHalo.scale.set(34, 34, 1);
    forestScene.add(moonHalo);

    // Rolling endless snow ground plane
    const groundSegs = isCoarseMobile ? 22 : 36;
    const groundGeo = track(new THREE.PlaneGeometry(180, 180, groundSegs, groundSegs));
    groundGeo.rotateX(-Math.PI / 2);
    const gPos = groundGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < gPos.count; i++) {
      const gx = gPos.getX(i);
      const gz = gPos.getZ(i);
      const pathClear = Math.min(1, Math.max(0, (Math.abs(gx) - 2.6) / 6));
      const bump =
        (Math.sin(gx * 0.14) * Math.cos(gz * 0.12) * 0.9 +
          Math.sin(gx * 0.05 + gz * 0.07) * 1.1) *
        pathClear;
      gPos.setY(i, bump);
    }
    groundGeo.computeVertexNormals();
    const groundMat = track(new THREE.MeshLambertMaterial({ color: 0xdcebff }));
    const ground = new THREE.Mesh(groundGeo, groundMat);
    forestScene.add(ground);

    // Endless Instanced Snow-Laden Pine Forest (compact draw calls tuned for mobile FPS)
    const treeCount = isCoarseMobile ? 110 : 230;
    const trunkGeo = track(new THREE.CylinderGeometry(0.16, 0.28, 2.2, 6));
    const lowerPineGeo = track(new THREE.ConeGeometry(1.7, 3.6, 7));
    const upperPineGeo = track(new THREE.ConeGeometry(1.22, 3.1, 7));
    const snowCapGeo = track(new THREE.ConeGeometry(0.95, 1.8, 7));

    const trunkMat = track(new THREE.MeshLambertMaterial({ color: 0x3b2a20 }));
    const pineMat = track(new THREE.MeshLambertMaterial({ color: 0x163832 }));
    const capMat = track(new THREE.MeshLambertMaterial({ color: 0xe6f2ff }));

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
    const lowerInst = new THREE.InstancedMesh(lowerPineGeo, pineMat, treeCount);
    const upperInst = new THREE.InstancedMesh(upperPineGeo, pineMat, treeCount);
    const capInst = new THREE.InstancedMesh(snowCapGeo, capMat, treeCount);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < treeCount; i++) {
      // Pseudo-random seeded layout keeping the center avenue unobstructed
      const s1 = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1;
      const s2 = Math.abs(Math.sin((i + 1) * 78.233) * 43758.5453) % 1;
      const s3 = Math.abs(Math.sin((i + 1) * 39.425) * 43758.5453) % 1;

      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (3.8 + s1 * 48);
      const z = 14 - s2 * 88;
      const sc = 0.85 + s3 * 1.15;

      dummy.position.set(x, 1.0 * sc, z);
      dummy.rotation.set(0, s3 * Math.PI * 2, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 3.0 * sc, z);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      lowerInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 4.9 * sc, z);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      upperInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 6.25 * sc, z);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      capInst.setMatrixAt(i, dummy.matrix);
    }
    [trunkInst, lowerInst, upperInst, capInst].forEach((inst) => {
      inst.instanceMatrix.needsUpdate = true;
      inst.computeBoundingSphere();
      forestScene.add(inst);
    });

    // Continuous 3D Falling Snowfall
    const snowCount = isCoarseMobile ? 260 : 750;
    const snowPos = new Float32Array(snowCount * 3);
    const snowVel = new Float32Array(snowCount);
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 48;
      snowPos[i * 3 + 1] = Math.random() * 22;
      snowPos[i * 3 + 2] = -36 + Math.random() * 44;
      snowVel[i] = 2.2 + Math.random() * 2.8;
    }
    const snowGeo = track(new THREE.BufferGeometry());
    const snowAttr = new THREE.BufferAttribute(snowPos, 3);
    snowGeo.setAttribute('position', snowAttr);
    const flakeTex = track(createSoftSnowflakeTexture());
    const snowMat = track(
      new THREE.PointsMaterial({
        size: 0.28,
        map: flakeTex,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      })
    );
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    forestScene.add(snowPoints);

    // ==================== THE TERRIFYING HORROR SNOWMAN ====================
    const snowman = new THREE.Group();
    snowman.position.set(0, 0, -29);
    forestScene.add(snowman);

    const snowBodyMat = track(new THREE.MeshLambertMaterial({ color: 0xcbd5e1 }));
    const bruisedSnowMat = track(new THREE.MeshLambertMaterial({ color: 0x94a3b8 }));
    const socketMat = track(new THREE.MeshBasicMaterial({ color: 0x050204 }));
    const stickMat = track(new THREE.MeshLambertMaterial({ color: 0x1c120e }));
    const charredNoseMat = track(new THREE.MeshLambertMaterial({ color: 0x7c2d12 }));
    const shroudMat = track(new THREE.MeshLambertMaterial({ color: 0x450a0a, side: THREE.DoubleSide }));
    const bloodFrostMat = track(new THREE.MeshBasicMaterial({ color: 0x7f1d1d }));
    const hatMat = track(new THREE.MeshLambertMaterial({ color: 0x09090b }));
    const icicleMat = track(new THREE.MeshLambertMaterial({ color: 0xdbeafe }));
    const eyeGlowMat = track(new THREE.MeshBasicMaterial({ color: 0xff1e2d }));

    // Warped, hulking lower mound
    const baseSphere = new THREE.Mesh(track(createScarredSnowGeometry(1.02, 20, 16, 1.3, 0.16)), bruisedSnowMat);
    baseSphere.position.y = 0.85;
    baseSphere.scale.set(1.12, 0.94, 1.05);
    snowman.add(baseSphere);

    // Tall hunched skeletal torso leaning forward aggressively
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 1.48, 0.08);
    torsoGroup.rotation.x = 0.22;
    snowman.add(torsoGroup);

    const midSphere = new THREE.Mesh(track(createScarredSnowGeometry(0.76, 20, 16, 4.7, 0.19)), snowBodyMat);
    midSphere.position.y = 0.82;
    midSphere.scale.set(1.08, 1.34, 0.94);
    torsoGroup.add(midSphere);

    // Rib-like jagged dark wood & frost scars jutting across chest
    const ribGeo = track(new THREE.ConeGeometry(0.065, 0.72, 6));
    ribGeo.rotateZ(Math.PI / 2);
    [-0.18, 0.1, 0.36].forEach((ry, idx) => {
      [-1, 1].forEach((side) => {
        const rib = new THREE.Mesh(ribGeo, idx === 1 ? bloodFrostMat : stickMat);
        rib.position.set(side * 0.42, 0.62 + ry, 0.56);
        rib.rotation.y = side * -0.55;
        rib.rotation.z = side * -0.2;
        torsoGroup.add(rib);
      });
    });

    // Jagged frozen icicle shoulder spikes erupting upward
    const spikeGeo = track(new THREE.ConeGeometry(0.11, 0.92, 5));
    [
      [-0.78, 1.45, -0.05, 0.52, 0.18],
      [-0.62, 1.62, -0.25, 0.35, -0.22],
      [0.78, 1.45, -0.05, -0.52, 0.18],
      [0.62, 1.62, -0.25, -0.35, -0.22],
      [0, 1.72, -0.45, 0, -0.55],
    ].forEach(([sx, sy, sz, rz, rx]) => {
      const sp = new THREE.Mesh(spikeGeo, icicleMat);
      sp.position.set(sx, sy, sz);
      sp.rotation.set(rx, 0, rz);
      torsoGroup.add(sp);
    });

    // Separate headGroup so it can snap & twitch unnaturally during stalk
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.98, 0.18);
    torsoGroup.add(headGroup);

    const headSphere = new THREE.Mesh(track(createScarredSnowGeometry(0.56, 20, 16, 9.1, 0.14)), snowBodyMat);
    headSphere.position.y = 0.24;
    headSphere.scale.set(0.95, 1.18, 0.96);
    headGroup.add(headSphere);

    // Deep sunken pitch-black eye sockets + tiny pinpoint blazing blood-crimson irises
    const socketGeo = track(new THREE.SphereGeometry(0.145, 12, 10));
    const eyeGeo = track(new THREE.SphereGeometry(0.048, 10, 8));
    [-0.19, 0.19].forEach((ex) => {
      const sock = new THREE.Mesh(socketGeo, socketMat);
      sock.position.set(ex, 0.38, 0.44);
      sock.scale.set(0.92, 1.25, 0.42);
      headGroup.add(sock);

      const eye = new THREE.Mesh(eyeGeo, eyeGlowMat);
      eye.position.set(ex, 0.39, 0.51);
      headGroup.add(eye);

      const eyeHalo = new THREE.Sprite(
        track(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: 0xff1e2d,
            transparent: true,
            opacity: 0.78,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      eyeHalo.position.set(ex, 0.39, 0.55);
      eyeHalo.scale.set(0.42, 0.42, 1);
      headGroup.add(eyeHalo);
    });

    // Intense blood-crimson face light casting terror across its fanged grin & snow
    const eyeLight = new THREE.PointLight(0xff1e2d, 10, 16, 1.35);
    eyeLight.position.set(0, 3.85, 1.45);
    snowman.add(eyeLight);

    // Eerie crimson back-rim light carving out its jagged icicle silhouette (desktop only to keep mobile fragment shader fast)
    const rimLight = isCoarseMobile ? null : new THREE.PointLight(0xb91c1c, 7, 12, 1.4);
    if (rimLight) {
      rimLight.position.set(0, 3.1, -1.6);
      snowman.add(rimLight);
    }

    // Wide ripped gaping black grinning maw lined with sharp uneven icicle fangs
    const mouthCavity = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.62, 0.28, 0.24)),
      socketMat
    );
    mouthCavity.position.set(0, 0.01, 0.45);
    mouthCavity.rotation.z = -0.04;
    headGroup.add(mouthCavity);

    const fangGeo = track(new THREE.ConeGeometry(0.036, 0.14, 5));
    for (let i = 0; i < 7; i++) {
      const fx = -0.24 + i * 0.08;
      // Upper fangs pointing down
      const upFang = new THREE.Mesh(fangGeo, icicleMat);
      upFang.position.set(fx, 0.09 + Math.abs(fx) * 0.06, 0.56);
      upFang.rotation.x = Math.PI;
      upFang.scale.set(1, 0.75 + ((i * 3) % 3) * 0.22, 1);
      headGroup.add(upFang);
      // Lower fangs pointing up
      const lowFang = new THREE.Mesh(fangGeo, icicleMat);
      lowFang.position.set(fx + 0.02, -0.08 + Math.abs(fx) * 0.05, 0.56);
      lowFang.scale.set(0.95, 0.65 + ((i * 5) % 3) * 0.25, 1);
      headGroup.add(lowFang);
    }

    // Dark crimson frost-blood streaks dripping down chin & neck
    const dripGeo = track(new THREE.BoxGeometry(0.045, 0.28, 0.04));
    [-0.22, -0.06, 0.11, 0.24].forEach((dx, i) => {
      const drip = new THREE.Mesh(dripGeo, bloodFrostMat);
      drip.position.set(dx, -0.2 - (i % 2) * 0.1, 0.5);
      drip.scale.y = 0.75 + (i % 3) * 0.45;
      headGroup.add(drip);
    });

    // Crooked blackened splintered nose spike
    const noseGeo = track(new THREE.ConeGeometry(0.072, 0.72, 7));
    noseGeo.rotateX(Math.PI / 2);
    const nose = new THREE.Mesh(noseGeo, charredNoseMat);
    nose.position.set(0.03, 0.22, 0.74);
    nose.rotation.set(0.18, 0.14, 0.35);
    headGroup.add(nose);

    // Crushed crooked top hat tilted menacingly over one eye socket
    const hatGroup = new THREE.Group();
    hatGroup.position.set(0.08, 0.78, -0.02);
    hatGroup.rotation.set(-0.14, 0.18, -0.28);
    headGroup.add(hatGroup);

    const brim = new THREE.Mesh(track(new THREE.CylinderGeometry(0.74, 0.7, 0.055, 18)), hatMat);
    hatGroup.add(brim);

    const hatBand = new THREE.Mesh(track(new THREE.CylinderGeometry(0.46, 0.45, 0.13, 16)), shroudMat);
    hatBand.position.y = 0.09;
    hatGroup.add(hatBand);

    const hatTop = new THREE.Mesh(track(new THREE.CylinderGeometry(0.36, 0.45, 0.76, 14)), hatMat);
    hatTop.position.y = 0.46;
    hatTop.rotation.z = 0.12;
    hatGroup.add(hatTop);

    // Tattered dark crimson shroud scarf + whipping strips
    const scarfRing = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.5, 0.11, 8, 18)),
      shroudMat
    );
    scarfRing.rotation.x = Math.PI / 2;
    scarfRing.position.y = 1.62;
    torsoGroup.add(scarfRing);

    const scarfTail = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.22, 1.05, 0.05)),
      shroudMat
    );
    scarfTail.position.set(0.42, 1.18, 0.4);
    scarfTail.rotation.z = 0.32;
    torsoGroup.add(scarfTail);

    // Elongated skeletal clawed branch arms reaching hungrily straight toward camera
    const upperArmGeo = track(new THREE.CylinderGeometry(0.045, 0.085, 1.45, 7));
    const foreArmGeo = track(new THREE.CylinderGeometry(0.032, 0.052, 1.35, 6));
    const clawGeo = track(new THREE.ConeGeometry(0.026, 0.42, 5));
    const armPivots: THREE.Group[] = [];
    [-1, 1].forEach((side) => {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * 0.76, 1.32, 0.08);
      armPivot.rotation.set(0.55, side * -0.25, side * -0.82);
      torsoGroup.add(armPivot);
      armPivots.push(armPivot);

      const upper = new THREE.Mesh(upperArmGeo, stickMat);
      upper.position.y = -0.68;
      armPivot.add(upper);

      const elbow = new THREE.Group();
      elbow.position.set(0, -1.32, 0.05);
      elbow.rotation.set(-0.95, 0, side * 0.32);
      armPivot.add(elbow);

      const fore = new THREE.Mesh(foreArmGeo, stickMat);
      fore.position.y = -0.64;
      elbow.add(fore);

      // 5 razor-sharp spreading icicle claws reaching toward the viewer
      for (let c = 0; c < 5; c++) {
        const ang = (c - 2) * 0.34;
        const claw = new THREE.Mesh(clawGeo, icicleMat);
        claw.position.set(Math.sin(ang) * 0.14, -1.38, Math.cos(ang) * 0.08);
        claw.rotation.set(Math.PI + 0.25, 0, -ang);
        elbow.add(claw);
      }
    });

    // ==================== FROST BLAST SHOCKWAVE & SHARDS ====================
    const blastSphereMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const blastSphere = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.8, 22, 18)),
      blastSphereMat
    );
    blastSphere.visible = false;
    forestScene.add(blastSphere);

    const blastRingMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const blastRing = new THREE.Mesh(
      track(new THREE.TorusGeometry(1.1, 0.14, 10, 32)),
      blastRingMat
    );
    blastRing.visible = false;
    forestScene.add(blastRing);

    const shardCount = isCoarseMobile ? 95 : 220;
    const shardGeo = track(new THREE.OctahedronGeometry(0.16, 0));
    const shardMat = track(new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
    const shardInst = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    shardInst.visible = false;
    const shardDirs: THREE.Vector3[] = [];
    const shardSpeeds: number[] = [];
    for (let i = 0; i < shardCount; i++) {
      const dir = new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.35) * 2,
        (Math.random() - 0.2) * 2.2
      ).normalize();
      shardDirs.push(dir);
      shardSpeeds.push(7 + Math.random() * 14);
    }
    forestScene.add(shardInst);

    // Subtle interactive pointer parallax look-around + resume Web Audio if suspended
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };
    const onUserInteract = () => audio.resume();
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerdown', onUserInteract);
    window.addEventListener('keydown', onUserInteract);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let disposed = false;
    let completed = false;
    let isHidden = document.hidden;
    let frameId = 0;
    let simTime = 0;
    let lastNow = performance.now();

    const onVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !disposed) {
        lastNow = performance.now();
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 32);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const updateDomOverlays = (t: number) => {
      // Captions (short evocative film cues, zero debug telemetry)
      if (captionRef.current) {
        let text = '';
        if (t < 2.6) text = 'CHRONICLES OF WINTER';
        else if (t < 5.2) text = 'OPENING THE RIFT...';
        else if (t < 8.0) text = 'SOMETHING IS WATCHING';
        else if (t < 10.6) text = 'TELEPORTING...';
        else if (t < 13.6) text = 'THE ENDLESS WINTER FOREST';
        else if (t < CHARGE_START) text = 'DO NOT LOOK BACK';
        else if (t < BLAST_START) text = 'IT FOUND YOU';
        captionRef.current.textContent = text;
        captionRef.current.style.opacity = t > BLAST_START ? '0' : '1';
      }

      // Hyperspace speed-lines overlay during peak warp (skip heavy conic mask on mobile to avoid compositor lag)
      if (speedLinesRef.current) {
        if (isCoarseMobile) {
          speedLinesRef.current.style.opacity = '0';
        } else {
          const warpStrength =
            t >= 2.8 && t <= 10.4
              ? Math.min(1, (t - 2.8) / 2.2) * (t > 9.8 ? (10.4 - t) / 0.6 : 1)
              : 0;
          speedLinesRef.current.style.opacity = String(warpStrength * 0.85);
        }
      }

      // Multi-frame glitch snapshot flashes (8.0s -> 10.25s)
      const flashInfo = createRealityFlashLabel(t);
      if (glitchOverlayRef.current && glitchLabelRef.current) {
        if (flashInfo) {
          glitchOverlayRef.current.style.opacity = '1';
          glitchOverlayRef.current.style.background = `radial-gradient(circle at 50% 48%, ${flashInfo.tint}, rgba(2, 6, 23, 0.72))`;
          glitchLabelRef.current.textContent = flashInfo.label;
        } else {
          glitchOverlayRef.current.style.opacity = '0';
        }
      }

      // Whiteout breach flash (9.95 -> 12.1s) and instant blinding blast snap (20.0 -> 20.42s)
      if (flashRef.current) {
        let whiteOpacity = 0;
        if (t >= 9.95 && t < 11.05) {
          whiteOpacity = (t - 9.95) / 1.1;
        } else if (t >= 11.05 && t < 12.1) {
          whiteOpacity = Math.max(0, 1 - (t - 11.05) / 1.05);
        } else if (t >= BLAST_START && t < TOTAL_DURATION) {
          const bp = (t - BLAST_START) / (TOTAL_DURATION - BLAST_START);
          whiteOpacity = Math.min(1, bp * 1.45);
        }
        flashRef.current.style.opacity = String(whiteOpacity);
      }
    };

    function tick() {
      if (disposed || isHidden || completed) return;
      const now = performance.now();
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      simTime += dt;
      const t = simTime;

      audio.update(t);
      updateDomOverlays(t);

      if (t < TELEPORT_END) {
        // ---- ACT I: EXTREME MULTI-FRAME TELEPORTATION ----
        const p = t / TELEPORT_END;
        // Swinging open the floating 3D winter book cover (0 -> 2.4s)
        const openP = Math.min(1, t / 2.2);
        const easedOpen = 1 - Math.pow(1 - openP, 3);
        portalCoverPivot.rotation.y = -easedOpen * 2.55;
        bookGroup.rotation.y = Math.sin(t * 0.9) * 0.16;
        bookGroup.rotation.x = Math.sin(t * 0.7) * 0.08;
        bookGroup.position.z = -3.1 + Math.max(0, t - 1.4) * 3.8;
        bookGroup.visible = t < 3.6;

        // Fluttering glowing pages spiraling outward around the vortex
        pageFlutters.forEach((pf) => {
          const ft = (t * pf.speed + pf.offset) % 3.0;
          const rad = 1.15 + ft * 0.92;
          const ang = pf.angle + t * 0.9;
          pf.mesh.position.z = -3.4 + ft * 1.65;
          pf.mesh.position.y = Math.sin(ang) * rad * 0.78;
          pf.mesh.position.x = Math.cos(ang) * rad;
          pf.mesh.rotation.x += dt * 4.2;
          pf.mesh.rotation.y += dt * 3.0;
          pf.mesh.visible = t > 0.7 && t < 8.5;
        });

        // Spinning concentric rune rings flying straight past the camera
        const tunnelSpeed = 12 + Math.pow(p, 2) * 58;
        portalRings.forEach((r) => {
          r.mesh.rotation.z += r.rotSpeed * dt * (1 + p * 2.5);
          r.mesh.position.z += tunnelSpeed * dt;
          if (r.mesh.position.z > 3) {
            r.mesh.position.z -= ringCount * 4.5;
          }
        });

        // Hyperspace stars rushing past camera
        const wAttr = warpGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < warpCount; i++) {
          let z = wAttr.getZ(i) + (28 + p * 95) * dt;
          if (z > 4) z -= 88;
          wAttr.setZ(i, z);
        }
        wAttr.needsUpdate = true;
        warpStars.rotation.z += dt * (0.4 + p * 2.8);

        // Dynamic FOV stretch & banking camera roll (only update projection matrix when FOV changes meaningfully)
        camera.position.set(
          Math.sin(t * 6.5) * 0.12 * p,
          Math.cos(t * 5.2) * 0.1 * p,
          1.4 - Math.sin(p * Math.PI) * 0.8
        );
        camera.rotation.set(0, 0, Math.sin(t * 2.1) * 0.34 * p);
        const targetWarpFov = 50 + Math.pow(p, 1.4) * 54;
        if (Math.abs(targetWarpFov - camera.fov) > 0.08) {
          camera.fov = targetWarpFov;
          camera.updateProjectionMatrix();
        }

        // Deep cosmic indigo-sapphire shift so glowing cyan & violet rings pop intensely
        const bgHue = 0.59 + Math.sin(t * 1.2) * 0.055 + p * 0.035;
        if (portalScene.background instanceof THREE.Color) {
          portalScene.background.setHSL(bgHue, 0.78, 0.016 + p * 0.038);
        }
        coreHalo.scale.set(9 + p * 14, 9 + p * 14, 1);

        renderer.render(portalScene, camera);
      } else {
        // ---- ACT II: ENDLESS 3D WINTER FOREST, SNOWMAN & FROST BLAST ----
        // Reset FOV cleanly from landing drop
        const forestT = t - TELEPORT_END;
        const dropP = Math.min(1, forestT / 0.85);
        const easedDrop = 1 - Math.pow(1 - dropP, 3);
        const baseY = 5.4 - easedDrop * 3.65;

        // Stalking horror snowman kinematics (z: -29 -> -1.1) with unnatural jerky twitches
        const approachP = Math.min(
          1,
          Math.max(0, (t - FOREST_APPROACH_START) / (CHARGE_START - FOREST_APPROACH_START))
        );
        const easedApproach = approachP * approachP * 0.55 + approachP * 0.45;
        const snowZ = -29 + easedApproach * 27.9;
        const hopPhase = Math.sin(forestT * 5.4);
        const stepBounce = t < CHARGE_START ? Math.abs(hopPhase) * 0.2 : 0;
        const sway = t < CHARGE_START ? Math.sin(forestT * 2.9) * 0.15 : 0;

        // Sharp unsettling head snaps & twitching
        const twitchTrigger = Math.sin(t * 19.7) * Math.sin(t * 7.3);
        const headSnap = Math.abs(twitchTrigger) > 0.72 ? Math.sign(twitchTrigger) * 0.42 : Math.sin(t * 2.6) * 0.14;
        headGroup.rotation.z = headSnap;
        headGroup.rotation.x = 0.08 + (Math.abs(twitchTrigger) > 0.8 ? -0.18 : 0);

        // Clawed arms reaching wider and shuddering toward viewer
        armPivots.forEach((ap, idx) => {
          const s = idx === 0 ? -1 : 1;
          ap.rotation.x = 0.45 + approachP * 0.55 + Math.sin(t * 11 + idx * 2) * 0.09;
          ap.rotation.z = s * (-0.82 - approachP * 0.22 + Math.cos(t * 9 + idx) * 0.08);
        });

        snowman.position.set(
          Math.sin(approachP * Math.PI * 3.5) * 0.55 * (1 - approachP * 0.6),
          stepBounce,
          snowZ
        );
        snowman.rotation.z = sway;

        // Shroud scarf strip whipping wildly
        scarfTail.rotation.z = 0.3 + Math.sin(t * 13) * 0.38;

        // Darken moonlit forest dread slightly while blood-crimson eye light flares violently
        const chargeP =
          t >= CHARGE_START && t < BLAST_START
            ? (t - CHARGE_START) / (BLAST_START - CHARGE_START)
            : 0;
        moonLight.intensity = 1.25 - approachP * 0.55;
        fHemi.intensity = 1.05 - approachP * 0.42;
        const flicker = Math.sin(t * 37) > 0.65 ? 1.45 : 1.0;
        eyeLight.intensity = (8 + approachP * 16 + chargeP * 42) * flicker;
        if (rimLight) {
          rimLight.intensity = 5 + approachP * 11 + chargeP * 22;
        }
        eyeGlowMat.color.setHex(chargeP > 0.55 ? 0xffffff : 0xff1e2d);

        if (chargeP > 0) {
          // Sudden horrifying lunge forward right before the blast!
          snowman.position.z = snowZ + chargeP * 1.45;
          snowman.position.y = Math.sin(chargeP * Math.PI) * 0.25;
          torsoGroup.rotation.x = 0.22 + chargeP * 0.34;
          blastSphere.visible = true;
          blastSphere.position.set(snowman.position.x, 3.0, snowman.position.z + 0.5);
          const cs = 0.25 + chargeP * 1.85;
          blastSphere.scale.set(cs, cs, cs);
          blastSphereMat.color.setHex(0xfecdd3);
          blastSphereMat.opacity = 0.35 + chargeP * 0.6;
        }

        // Camera shake on heavy footsteps, charge shriek, and brutal blast impact!
        let shakeAmp = 0;
        if (t >= FOREST_APPROACH_START && t < CHARGE_START) {
          shakeAmp = Math.max(0, 1 - Math.abs(hopPhase) * 3.2) * 0.1 * approachP;
        } else if (chargeP > 0) {
          shakeAmp = 0.12 + chargeP * 0.28;
        } else if (t >= BLAST_START) {
          const bp = (t - BLAST_START) / (TOTAL_DURATION - BLAST_START);
          shakeAmp = 0.85;

          // Instant explosive shockwave & shard burst directly into camera
          blastSphere.visible = true;
          blastRing.visible = true;
          shardInst.visible = true;
          blastSphere.position.set(0, 2.5, 0.2);
          const ex = 2.0 + bp * 32;
          blastSphere.scale.set(ex, ex, ex);
          blastSphereMat.color.setHex(0xf0f9ff);
          blastSphereMat.opacity = 0.96;

          blastRing.position.set(0, 2.5, 0.2);
          const rx = 1.5 + bp * 26;
          blastRing.scale.set(rx, rx, 1);
          blastRingMat.color.setHex(0xff1e2d);
          blastRingMat.opacity = Math.max(0, 1 - bp * 0.55);

          for (let i = 0; i < shardCount; i++) {
            const d = shardDirs[i];
            const dist = bp * shardSpeeds[i] * 1.45;
            dummy.position.set(d.x * dist, 2.4 + d.y * dist, -0.4 + d.z * dist);
            dummy.rotation.set(bp * 12 + i, bp * 9 + i, i);
            const ss = 0.85 + (i % 4) * 0.4;
            dummy.scale.set(ss, ss * 1.6, ss);
            dummy.updateMatrix();
            shardInst.setMatrixAt(i, dummy.matrix);
          }
          shardInst.instanceMatrix.needsUpdate = true;
        }

        // Snowfall continuous motion wrapping seamlessly around camera volume
        for (let i = 0; i < snowCount; i++) {
          let sy = snowAttr.getY(i) - snowVel[i] * dt;
          let sx = snowAttr.getX(i) + Math.sin(t * 0.8 + i) * 0.9 * dt;
          if (sy < 0) sy = 21;
          if (sx > 24) sx = -24;
          if (sx < -24) sx = 24;
          snowAttr.setY(i, sy);
          snowAttr.setX(i, sx);
        }
        snowAttr.needsUpdate = true;

        // Smooth camera breathing + subtle pointer look-around + step/blast shake
        const shakeX = (Math.random() - 0.5) * shakeAmp;
        const shakeY = (Math.random() - 0.5) * shakeAmp;
        const nextFov = THREE.MathUtils.damp(camera.fov, t >= BLAST_START ? 78 : 54, 6, dt);
        if (Math.abs(nextFov - camera.fov) > 0.08) {
          camera.fov = nextFov;
          camera.updateProjectionMatrix();
        }
        camera.position.set(
          pointerX * 0.55 + shakeX,
          baseY + Math.sin(t * 1.1) * 0.08 - pointerY * 0.2 + shakeY,
          3.2
        );
        camera.lookAt(pointerX * 1.8, 2.2 - pointerY * 0.9, -12);

        renderer.render(forestScene, camera);
      }

      if (t >= TOTAL_DURATION) {
        completed = true;
        onBlastCompleteRef.current();
        return;
      }

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onUserInteract);
      window.removeEventListener('keydown', onUserInteract);
      window.removeEventListener('resize', onResize);
      audio.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#04091A] select-none">
      {/* Dedicated Isolated Full-Viewport 3D WebGL Canvas */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full touch-none" />

      {/* Hyperspace Radial Speed-Lines Overlay */}
      <div
        ref={speedLinesRef}
        className="pointer-events-none fixed inset-0 z-10 opacity-0 transition-opacity duration-200"
        style={{
          background:
            'repeating-conic-gradient(from 0deg at 50% 50%, rgba(186,230,253,0.22) 0deg 2deg, transparent 2deg 14deg)',
          maskImage: 'radial-gradient(circle at 50% 50%, transparent 18%, black 68%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, transparent 18%, black 68%)',
        }}
      />

      {/* Multi-Frame Glitch Reality Snapshot Overlay (8.0s -> 10.25s) */}
      <div
        ref={glitchOverlayRef}
        className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center opacity-0 transition-opacity duration-75"
      >
        <div className="px-6 py-3 border-2 border-[#BAE6FD]/85 bg-[#020617]/70 rounded-xl shadow-2xl">
          <span
            ref={glitchLabelRef}
            className="font-mono-stamp text-sm sm:text-lg font-extrabold tracking-[0.22em] text-[#E0F2FE] uppercase"
          />
        </div>
      </div>

      {/* Minimal Evocative Chapter Caption at Bottom Center */}
      <div className="pointer-events-none fixed bottom-[max(1.8rem,env(safe-area-inset-bottom))] inset-x-0 z-20 flex justify-center px-4">
        <p
          ref={captionRef}
          className="font-mono-stamp text-xs sm:text-sm font-bold tracking-[0.28em] text-[#E0F2FE] drop-shadow-[0_2px_10px_rgba(2,132,199,0.9)] text-center transition-opacity duration-300"
        />
      </div>

      {/* Subtle Corner Controls (Mute + Return to Library) */}
      <div className="fixed top-[max(0.85rem,env(safe-area-inset-top))] right-[max(0.85rem,env(safe-area-inset-right))] z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleMute}
          className="px-3 py-1.5 rounded-full bg-[#0F172A]/85 hover:bg-[#1E293B] border border-[#38BDF8]/60 text-[#E0F2FE] font-mono-stamp text-[11px] font-bold cursor-pointer transition-colors"
        >
          {muted ? 'Unmute' : 'Sound On'}
        </button>
        <button
          type="button"
          onClick={onExitEarly}
          className="px-3 py-1.5 rounded-full bg-[#0F172A]/85 hover:bg-[#1E293B] border border-[#E0F2FE]/50 text-[#E0F2FE] font-mono-stamp text-[11px] font-bold cursor-pointer transition-colors"
        >
          Return
        </button>
      </div>

      {/* Whiteout Breach & Frost Blast Flash Overlay */}
      <div
        ref={flashRef}
        className="pointer-events-none fixed inset-0 z-40 bg-[#F0F9FF] opacity-0"
      />
    </div>
  );
};
