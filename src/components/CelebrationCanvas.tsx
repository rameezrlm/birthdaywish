import { useEffect, useRef } from 'react';

interface CelebrationCanvasProps {
  active: boolean;
  intense?: boolean;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  angle: number;
  spin: number;
  color: string;
}

interface Balloon {
  x: number;
  y: number;
  vy: number;
  swayOffset: number;
  radiusX: number;
  radiusY: number;
  color: string;
  highlight: string;
}

const PALETTE = ['#F3D578', '#D4AF37', '#E11D48', '#F7F1E5', '#FB7185', '#FBBF24'];

export function CelebrationCanvas({ active, intense = true }: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(active);
  const intenseRef = useRef(intense);
  activeRef.current = active;
  intenseRef.current = intense;

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const sparks: FireworkSpark[] = [];
    const confettiCount = width < 640 ? 32 : 55;
    const confetti: ConfettiPiece[] = Array.from({ length: confettiCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * -height,
      vx: (Math.random() - 0.5) * 1.6,
      vy: 1.5 + Math.random() * 2.1,
      w: 5 + Math.random() * 6,
      h: 3 + Math.random() * 4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.1,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    }));

    const balloonPalette = [
      { color: 'rgba(159, 18, 57, 0.72)', highlight: 'rgba(251, 113, 133, 0.45)' },
      { color: 'rgba(212, 175, 55, 0.72)', highlight: 'rgba(243, 213, 120, 0.5)' },
      { color: 'rgba(247, 241, 229, 0.55)', highlight: 'rgba(255, 255, 255, 0.5)' },
    ];

    const balloonCount = width < 640 ? 6 : 10;
    const balloons: Balloon[] = Array.from({ length: balloonCount }, (_, i) => {
      const style = balloonPalette[i % balloonPalette.length];
      return {
        x: Math.random() * width,
        y: height + Math.random() * height * 0.7,
        vy: -(0.75 + Math.random() * 0.65),
        swayOffset: Math.random() * Math.PI * 2,
        radiusX: 16 + Math.random() * 8,
        radiusY: 21 + Math.random() * 9,
        color: style.color,
        highlight: style.highlight,
      };
    });

    const spawnBurst = (cx: number, cy: number) => {
      const count = width < 640 ? 22 : 34;
      const baseColor = PALETTE[Math.floor(Math.random() * 3)]; // Gold, light gold, or crimson
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.8 + Math.random() * 4.5;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.018 + Math.random() * 0.015,
          color: i % 4 === 0 ? '#F7F1E5' : baseColor,
          size: 1.8 + Math.random() * 2,
        });
      }
    };

    // Initial celebratory bursts
    spawnBurst(width * 0.28, height * 0.28);
    spawnBurst(width * 0.72, height * 0.25);
    spawnBurst(width * 0.5, height * 0.2);

    let frame = 0;
    let rafId = 0;
    let lastTick = 0;

    const animate = (timestamp = 0) => {
      if (!activeRef.current) return;
      if (timestamp - lastTick < 32) {
        rafId = window.requestAnimationFrame(animate);
        return;
      }
      lastTick = timestamp;
      ctx.clearRect(0, 0, width, height);
      frame += 1;

      if (!prefersReducedMotion) {
        const burstInterval = intenseRef.current ? 75 : 150;
        if (frame % burstInterval === 0) {
          spawnBurst(
            width * (0.15 + Math.random() * 0.7),
            height * (0.14 + Math.random() * 0.34)
          );
        }

        // Draw balloons behind fireworks
        for (const b of balloons) {
          b.y += b.vy;
          const sway = Math.sin(frame * 0.018 + b.swayOffset) * 0.45;
          b.x += sway;
          if (b.y < -80) {
            b.y = height + 60;
            b.x = Math.random() * width;
          }

          // String
          ctx.strokeStyle = 'rgba(243, 213, 120, 0.3)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(b.x, b.y + b.radiusY);
          ctx.quadraticCurveTo(b.x + sway * 10, b.y + b.radiusY + 18, b.x - sway * 6, b.y + b.radiusY + 36);
          ctx.stroke();

          // Balloon body
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.ellipse(b.x, b.y, b.radiusX, b.radiusY, 0, 0, Math.PI * 2);
          ctx.fill();

          // Highlight
          ctx.fillStyle = b.highlight;
          ctx.beginPath();
          ctx.ellipse(
            b.x - b.radiusX * 0.32,
            b.y - b.radiusY * 0.32,
            b.radiusX * 0.22,
            b.radiusY * 0.28,
            -0.4,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        // Confetti ribbons
        for (const c of confetti) {
          c.x += c.vx + Math.sin(frame * 0.03 + c.angle) * 0.35;
          c.y += c.vy;
          c.angle += c.spin;
          if (c.y > height + 20) {
            c.y = -20;
            c.x = Math.random() * width;
          }
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.angle);
          ctx.fillStyle = c.color;
          ctx.globalAlpha = 0.85;
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
          ctx.restore();
        }

        // Firework sparks
        for (let i = sparks.length - 1; i >= 0; i -= 1) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.045; // gravity
          s.vx *= 0.985;
          s.alpha -= s.decay;
          if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="celebration-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
}
