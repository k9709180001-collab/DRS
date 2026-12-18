import React, { useEffect, useRef } from 'react';

interface StreamLine {
  yRatio: number;
  amp: number;
  freq: number;
  speed: number;
  phase: number;
  width: number;
  hue: 'cyan' | 'teal' | 'sky';
  pulseOffset: number;
  pulseSpeed: number;
}

interface DriftParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

const STREAM_LINES: readonly StreamLine[] = [
  { yRatio: 0.16, amp: 14, freq: 0.0042, speed: 0.65, phase: 0.2, width: 1.4, hue: 'sky', pulseOffset: 0.1, pulseSpeed: 0.17 },
  { yRatio: 0.30, amp: 20, freq: 0.0036, speed: 0.52, phase: 1.4, width: 1.8, hue: 'cyan', pulseOffset: 0.45, pulseSpeed: 0.14 },
  { yRatio: 0.46, amp: 16, freq: 0.0051, speed: 0.78, phase: 2.8, width: 1.2, hue: 'teal', pulseOffset: 0.72, pulseSpeed: 0.21 },
  { yRatio: 0.62, amp: 24, freq: 0.0032, speed: 0.44, phase: 0.9, width: 2.2, hue: 'cyan', pulseOffset: 0.28, pulseSpeed: 0.12 },
  { yRatio: 0.74, amp: 18, freq: 0.0045, speed: 0.88, phase: 4.1, width: 1.5, hue: 'sky', pulseOffset: 0.60, pulseSpeed: 0.19 },
  { yRatio: 0.86, amp: 12, freq: 0.0056, speed: 0.95, phase: 5.2, width: 1.1, hue: 'teal', pulseOffset: 0.88, pulseSpeed: 0.24 }
];

const HUE_RGB: Record<StreamLine['hue'], string> = {
  sky: '125, 211, 252',
  cyan: '56, 189, 248',
  teal: '45, 212, 191'
};

export const DeepCurrentFlow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 1;
    let height = 1;
    let rafId = 0;
    let isVisible = true;
    let disposed = false;

    const particles: DriftParticle[] = Array.from({ length: 54 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: 0.08 + (((i * 41) % 84) / 100),
      vx: 0.00045 + (i % 7) * 0.00018,
      vy: (i % 2 === 0 ? 1 : -1) * (0.00004 + (i % 5) * 0.00001),
      size: 0.9 + (i % 4) * 0.65,
      alpha: 0.18 + (i % 5) * 0.11,
      phase: i * 0.77
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = Math.max(parent.clientWidth, 1);
      height = Math.max(parent.clientHeight, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const sampleY = (line: StreamLine, x: number, t: number) =>
      height * line.yRatio +
      Math.sin(x * line.freq - t * line.speed + line.phase) * line.amp +
      Math.cos(x * line.freq * 0.55 - t * line.speed * 0.65) * (line.amp * 0.45);

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle abyssal current volumetric wash sweeping gently across lower deck
      const washX = ((t * 0.055) % 1.6) - 0.3;
      const washGrad = ctx.createRadialGradient(
        width * washX,
        height * 0.72,
        10,
        width * washX,
        height * 0.72,
        Math.max(width * 0.46, 260)
      );
      washGrad.addColorStop(0, 'rgba(14, 165, 233, 0.16)');
      washGrad.addColorStop(0.5, 'rgba(20, 184, 166, 0.05)');
      washGrad.addColorStop(1, 'rgba(1, 7, 18, 0)');
      ctx.fillStyle = washGrad;
      ctx.fillRect(0, 0, width, height);

      // Deep-sea hydrodynamic streamlines + luminous traveling current flashes
      const step = Math.max(18, Math.round(width / 56));
      for (let i = 0; i < STREAM_LINES.length; i++) {
        const line = STREAM_LINES[i];
        const rgb = HUE_RGB[line.hue];

        // Base ambient current ribbon
        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const y = sampleY(line, x, t);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${rgb}, 0.13)`;
        ctx.lineWidth = line.width;
        ctx.stroke();

        // Bioluminescent flash pulse racing along the streamline
        const pulseNorm = (t * line.pulseSpeed + line.pulseOffset) % 1.35 - 0.17;
        const pulseCenter = width * pulseNorm;
        const pulseLen = Math.max(150, width * 0.19);
        const startX = Math.max(0, pulseCenter - pulseLen);
        const endX = Math.min(width, pulseCenter + pulseLen);

        if (endX > startX) {
          const grad = ctx.createLinearGradient(startX, 0, endX, 0);
          grad.addColorStop(0, `rgba(${rgb}, 0)`);
          grad.addColorStop(0.45, `rgba(${rgb}, 0.62)`);
          grad.addColorStop(0.52, 'rgba(240, 249, 255, 0.92)');
          grad.addColorStop(0.62, `rgba(${rgb}, 0.48)`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);

          ctx.save();
          ctx.beginPath();
          const pStep = 14;
          for (let x = startX; x <= endX; x += pStep) {
            const y = sampleY(line, x, t);
            if (x === startX) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = grad;
          ctx.lineWidth = line.width * 2.1;
          ctx.lineCap = 'round';
          ctx.shadowColor = `rgba(${rgb}, 0.78)`;
          ctx.shadowBlur = 14;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Drifting underwater marine-snow / current streak particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy + Math.sin(t * 0.9 + p.phase) * 0.00008;
          if (p.x > 1.04) {
            p.x = -0.04;
            p.y = 0.08 + ((i * 37 + Math.floor(t * 13)) % 84) / 100;
          }
          if (p.y < 0.05) p.y = 0.92;
          if (p.y > 0.95) p.y = 0.08;
        }
        const px = p.x * width;
        const py = p.y * height;
        const shimmer = 0.65 + 0.35 * Math.sin(t * 2.4 + p.phase);
        const a = p.alpha * shimmer;

        // Subtle horizontal flow tail
        const tailLen = 8 + p.vx * 18000;
        const tailGrad = ctx.createLinearGradient(px - tailLen, py, px, py);
        tailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        tailGrad.addColorStop(1, `rgba(186, 230, 253, ${a.toFixed(3)})`);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = Math.max(0.8, p.size * 0.65);
        ctx.beginPath();
        ctx.moveTo(px - tailLen, py);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Crisp glowing speck head
        ctx.fillStyle = `rgba(224, 242, 254, ${Math.min(0.95, a * 1.4).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries.some((e) => e.isIntersecting);
            },
            { threshold: 0.02 }
          )
        : null;
    observer?.observe(canvas);

    window.addEventListener('resize', resize);

    let start = performance.now();
    if (prefersReducedMotion) {
      drawFrame(2.4);
    } else {
      const loop = (now: number) => {
        if (disposed) return;
        if (isVisible) {
          drawFrame((now - start) / 1000);
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="footer-current-canvas"
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
    />
  );
};
