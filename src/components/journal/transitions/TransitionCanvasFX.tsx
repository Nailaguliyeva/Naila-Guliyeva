import React, { useEffect, useRef } from 'react';
import type { TransitionKind } from './transitionTypes';

interface TransitionCanvasFXProps {
  kind: TransitionKind;
  targetTitle: string;
  durationMs: number;
  active: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  alpha: number;
  rot: number;
  vrot: number;
  color: string;
  phase: number;
  speed: number;
  kind: 'star' | 'petal' | 'scrap' | 'bubble' | 'mote';
}

function sampleTitleTargets(
  title: string,
  width: number,
  height: number,
  maxPoints: number
): { x: number; y: number }[] {
  const off = document.createElement('canvas');
  off.width = Math.max(320, Math.min(900, Math.floor(width * 0.86)));
  off.height = 170;
  const octx = off.getContext('2d');
  if (!octx) return [];

  const fontSize = Math.max(30, Math.min(64, Math.floor(off.width / Math.max(7, title.length * 0.65))));
  octx.clearRect(0, 0, off.width, off.height);
  octx.fillStyle = '#ffffff';
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.font = `600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
  octx.fillText(title, off.width / 2, off.height / 2, off.width - 28);

  const img = octx.getImageData(0, 0, off.width, off.height).data;
  const candidates: { x: number; y: number }[] = [];
  const step = width < 640 ? 5 : 4;
  const offsetX = (width - off.width) / 2;
  const offsetY = (height - off.height) / 2 - 14;

  for (let y = 0; y < off.height; y += step) {
    for (let x = 0; x < off.width; x += step) {
      const a = img[(y * off.width + x) * 4 + 3];
      if (a > 110) {
        candidates.push({ x: offsetX + x, y: offsetY + y });
      }
    }
  }

  if (candidates.length <= maxPoints) return candidates;
  const sampled: { x: number; y: number }[] = [];
  const stride = candidates.length / maxPoints;
  for (let i = 0; i < maxPoints; i++) {
    sampled.push(candidates[Math.floor(i * stride)]);
  }
  return sampled;
}

export const TransitionCanvasFX: React.FC<TransitionCanvasFXProps> = ({
  kind,
  targetTitle,
  durationMs,
  active,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isLowPerf =
      window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const scaleFactor = isLowPerf ? 0.5 : 1;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, isLowPerf ? 1.5 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = [];
    const palette = ['#f4a7c0', '#ffe7bd', '#fff7ef', '#c96f93', '#d9ae72'];

    if (kind === 'journal-alive') {
      const count = Math.round(68 * scaleFactor);
      for (let i = 0; i < count; i++) {
        const types: Particle['kind'][] = ['petal', 'scrap', 'star'];
        particles.push({
          x: Math.random() * width,
          y: height * (0.2 + Math.random() * 0.75),
          vx: (Math.random() - 0.5) * 1.4,
          vy: -1.1 - Math.random() * 2.1,
          tx: Math.random() * width,
          ty: Math.random() * height,
          size: 4 + Math.random() * 8,
          alpha: 0.35 + Math.random() * 0.6,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.08,
          color: palette[i % palette.length],
          phase: Math.random() * Math.PI * 2,
          speed: 0.7 + Math.random() * 1.3,
          kind: types[i % types.length],
        });
      }
    } else if (kind === 'stardust-explosion') {
      const maxPts = Math.round(240 * scaleFactor);
      const targets = sampleTitleTargets(targetTitle, width, height, maxPts);
      const count = Math.max(targets.length, Math.round(130 * scaleFactor));
      for (let i = 0; i < count; i++) {
        const tgt = targets[i % Math.max(1, targets.length)] || {
          x: width / 2 + (Math.random() - 0.5) * 260,
          y: height / 2 + (Math.random() - 0.5) * 70,
        };
        const angle = Math.random() * Math.PI * 2;
        const radius = 14 + Math.random() * 60;
        particles.push({
          x: width / 2 + Math.cos(angle) * radius,
          y: height / 2 + Math.sin(angle) * radius,
          vx: Math.cos(angle) * (4 + Math.random() * 6),
          vy: Math.sin(angle) * (3.5 + Math.random() * 5),
          tx: tgt.x,
          ty: tgt.y,
          size: 1.2 + Math.random() * 2.5,
          alpha: 0.65 + Math.random() * 0.35,
          rot: 0,
          vrot: 0,
          color: i % 3 === 0 ? '#ffd89b' : i % 2 === 0 ? '#ffc4dc' : '#ffffff',
          phase: Math.random() * Math.PI * 2,
          speed: 0.8 + Math.random() * 1.6,
          kind: 'star',
        });
      }
    } else if (kind === 'underwater-passage') {
      const bubbles = Math.round(52 * scaleFactor);
      for (let i = 0; i < bubbles; i++) {
        particles.push({
          x: Math.random() * width,
          y: height * (0.25 + Math.random() * 0.9),
          vx: (Math.random() - 0.5) * 0.55,
          vy: -1.4 - Math.random() * 2.6,
          tx: 0,
          ty: 0,
          size: 3 + Math.random() * 10,
          alpha: 0.25 + Math.random() * 0.55,
          rot: 0,
          vrot: 0,
          color: i % 3 === 0 ? '#ffe7d4' : '#d8f6ff',
          phase: Math.random() * Math.PI * 2,
          speed: 1 + Math.random(),
          kind: i % 4 === 0 ? 'mote' : 'bubble',
        });
      }
    } else if (kind === 'butterfly-journey') {
      const count = Math.round(56 * scaleFactor);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: -100,
          y: height * 0.65,
          vx: 0,
          vy: 0,
          tx: 0,
          ty: 0,
          size: 1.5 + Math.random() * 3.2,
          alpha: 0,
          rot: Math.random() * Math.PI * 2,
          vrot: 0.04,
          color: i % 2 === 0 ? '#f7d288' : '#f8b9cf',
          phase: i / count,
          speed: 0.8 + Math.random() * 1.1,
          kind: 'star',
        });
      }
    } else if (kind === 'ink-bloom') {
      const count = Math.round(28 * scaleFactor);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.35;
        particles.push({
          x: width * 0.5,
          y: height * 0.44,
          vx: Math.cos(angle) * (0.6 + Math.random() * 1.5),
          vy: Math.sin(angle) * (0.45 + Math.random() * 1.2),
          tx: Math.random() * width,
          ty: Math.random() * height,
          size: 28 + Math.random() * 72,
          alpha: 0.14 + Math.random() * 0.12,
          rot: angle,
          vrot: 0,
          color: i % 3 === 0 ? '#1b4965' : i % 2 === 0 ? '#7a2e58' : '#3a7ca5',
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 0.8,
          kind: 'mote',
        });
      }
    } else {
      // Gentle luminous atmosphere motes for golden-hour, detail-zoom, cloud-fall, clock, window, glass, book, polaroid
      const count = Math.round((kind === 'detail-zoom' || kind === 'golden-hour' ? 70 : 38) * scaleFactor);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: kind === 'cloud-fall' ? -1.4 - Math.random() * 1.8 : -0.4 - Math.random() * 0.9,
          tx: 0,
          ty: 0,
          size: 1.4 + Math.random() * 3.4,
          alpha: 0.25 + Math.random() * 0.65,
          rot: Math.random() * Math.PI * 2,
          vrot: 0.03,
          color:
            kind === 'golden-hour' || kind === 'magical-clock'
              ? '#ffe2a6'
              : kind === 'cloud-fall'
                ? '#fff7fb'
                : '#ffd3e5',
          phase: Math.random() * Math.PI * 2,
          speed: 0.8 + Math.random(),
          kind: kind === 'detail-zoom' || kind === 'magical-clock' ? 'star' : 'mote',
        });
      }
    }

    const startTime = performance.now();
    let frameId = 0;

    const drawStar = (x: number, y: number, r: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - r * 1.9);
      ctx.lineTo(x + r * 0.48, y - r * 0.48);
      ctx.lineTo(x + r * 1.9, y);
      ctx.lineTo(x + r * 0.48, y + r * 0.48);
      ctx.lineTo(x, y + r * 1.9);
      ctx.lineTo(x - r * 0.48, y + r * 0.48);
      ctx.lineTo(x - r * 1.9, y);
      ctx.lineTo(x - r * 0.48, y - r * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / durationMs);
      const envelope = p < 0.15 ? p / 0.15 : p > 0.8 ? (1 - p) / 0.2 : 1;

      ctx.clearRect(0, 0, width, height);

      if (kind === 'ink-bloom') {
        // Soft spreading watercolor petals & translucent ink washes
        const bloomScale = Math.min(1.45, p * 1.55);
        const cx = width * 0.5;
        const cy = height * 0.44;
        const maxR = Math.hypot(width, height) * 0.62 * bloomScale;

        const wash = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(16, maxR));
        wash.addColorStop(0, `rgba(24, 58, 92, ${0.84 * envelope})`);
        wash.addColorStop(0.45, `rgba(110, 44, 86, ${0.65 * envelope})`);
        wash.addColorStop(0.8, `rgba(60, 128, 166, ${0.38 * envelope})`);
        wash.addColorStop(1, 'rgba(255, 248, 245, 0)');
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, width, height);

        for (const pt of particles) {
          const r = pt.size * (0.4 + p * 3.2);
          const lx = cx + Math.cos(pt.rot) * p * width * 0.36;
          const ly = cy + Math.sin(pt.rot) * p * height * 0.34;
          ctx.save();
          ctx.globalAlpha = pt.alpha * envelope;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(lx, ly, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (kind === 'underwater-passage') {
        // Volumetric diagonal sunlight rays underwater
        ctx.save();
        for (let r = 0; r < 5; r++) {
          const rx = width * (0.14 + r * 0.19) + Math.sin(p * 3 + r) * 24;
          const rayGrad = ctx.createLinearGradient(rx, 0, rx + 110, height);
          rayGrad.addColorStop(0, `rgba(255, 246, 214, ${0.2 * envelope})`);
          rayGrad.addColorStop(1, 'rgba(130, 218, 232, 0)');
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(rx - 35, 0);
          ctx.lineTo(rx + 45, 0);
          ctx.lineTo(rx + 185, height);
          ctx.lineTo(rx + 35, height);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        for (const pt of particles) {
          pt.y += pt.vy * 1.4;
          pt.x += Math.sin(elapsed * 0.004 + pt.phase) * 0.65;
          if (pt.y < -20) pt.y = height + 20;
          ctx.save();
          ctx.globalAlpha = pt.alpha * envelope;
          if (pt.kind === 'bubble') {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.fillStyle = 'rgba(210, 248, 255, 0.25)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      } else if (kind === 'butterfly-journey') {
        // Sparkling trail tracing the cubic arc from bottom-left to top-right
        for (const pt of particles) {
          const trailT = p - pt.phase * 0.32;
          if (trailT <= 0 || trailT >= 1) continue;
          const fade = Math.max(0, 1 - pt.phase) * envelope;
          const bx = width * (0.08 + trailT * 0.84);
          const by =
            height * (0.7 - Math.sin(trailT * Math.PI) * 0.32 - trailT * 0.25) +
            Math.sin(pt.rot + elapsed * 0.006) * 14;
          drawStar(
            bx + Math.cos(pt.rot * 2) * 10,
            by + Math.sin(pt.rot * 2) * 10,
            pt.size,
            pt.color,
            fade * 0.9
          );
        }
      } else if (kind === 'stardust-explosion') {
        // Phase 0..0.32 explode outward, Phase 0.32..0.78 coalesce into chapter title, Phase 0.78..1 disperse
        for (const pt of particles) {
          if (p < 0.28) {
            pt.x += pt.vx * 1.1;
            pt.y += pt.vy * 1.1;
            pt.vx *= 0.95;
            pt.vy *= 0.95;
          } else if (p < 0.78) {
            pt.x += (pt.tx - pt.x) * 0.14;
            pt.y += (pt.ty - pt.y) * 0.14;
          } else {
            pt.y -= 1.2;
            pt.x += Math.sin(pt.phase + elapsed * 0.005) * 1.2;
          }
          const twinkle = 0.6 + 0.4 * Math.sin(elapsed * 0.01 * pt.speed + pt.phase);
          drawStar(pt.x, pt.y, pt.size * 0.9, pt.color, pt.alpha * twinkle * envelope);
        }
      } else if (kind === 'detail-zoom') {
        // Radial star streaks accelerating outward as we dive into "Dreams"
        const cx = width / 2;
        const cy = height / 2;
        for (const pt of particles) {
          const dx = pt.x - cx;
          const dy = pt.y - cy;
          pt.x += dx * (0.02 + p * 0.055);
          pt.y += dy * (0.02 + p * 0.055);
          if (pt.x < 0 || pt.x > width || pt.y < 0 || pt.y > height) {
            pt.x = cx + (Math.random() - 0.5) * 90;
            pt.y = cy + (Math.random() - 0.5) * 90;
          }
          drawStar(pt.x, pt.y, pt.size * (0.8 + p), pt.color, pt.alpha * envelope);
        }
      } else {
        // Living journal petals/scraps, clouds wisps, golden-hour motes
        for (const pt of particles) {
          pt.x += pt.vx + Math.sin(elapsed * 0.003 + pt.phase) * 0.75;
          pt.y += pt.vy;
          pt.rot += pt.vrot;
          if (pt.y < -30) pt.y = height + 20;

          if (pt.kind === 'star') {
            drawStar(pt.x, pt.y, pt.size * 0.48, pt.color, pt.alpha * envelope);
          } else if (pt.kind === 'petal') {
            ctx.save();
            ctx.translate(pt.x, pt.y);
            ctx.rotate(pt.rot);
            ctx.globalAlpha = pt.alpha * envelope;
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, pt.size * 0.7, pt.size * 0.36, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else if (pt.kind === 'scrap') {
            ctx.save();
            ctx.translate(pt.x, pt.y);
            ctx.rotate(pt.rot);
            ctx.globalAlpha = pt.alpha * envelope * 0.85;
            ctx.fillStyle = '#fffaf2';
            ctx.strokeStyle = 'rgba(183, 128, 66, 0.35)';
            ctx.lineWidth = 0.8;
            ctx.fillRect(-pt.size * 0.65, -pt.size * 0.45, pt.size * 1.3, pt.size * 0.9);
            ctx.strokeRect(-pt.size * 0.65, -pt.size * 0.45, pt.size * 1.3, pt.size * 0.9);
            ctx.restore();
          } else {
            ctx.save();
            ctx.globalAlpha = pt.alpha * envelope;
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      if (elapsed < durationMs) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    frameId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [active, durationMs, kind, targetTitle]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[72] h-full w-full"
    />
  );
};
