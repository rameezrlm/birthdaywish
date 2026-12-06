import { useEffect, useRef } from 'react';

interface StarfieldCanvasProps {
  intensity?: 'calm' | 'warm';
  paused?: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
  tint: string;
}

interface FloatingEmber {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  isHeart: boolean;
}

export function StarfieldCanvas({ intensity = 'calm', paused = false }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intensityRef = useRef(intensity);
  const pausedRef = useRef(paused);
  intensityRef.current = intensity;
  pausedRef.current = paused;

  useEffect(() => {
    if (paused) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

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

    const starCount = width < 640 ? 60 : 110;
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.35,
      alpha: Math.random() * 0.65 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.015,
      tint: i % 5 === 0 ? '243, 213, 120' : i % 9 === 0 ? '225, 29, 72' : '247, 241, 229',
    }));

    const emberCount = width < 640 ? 10 : 18;
    const embers: FloatingEmber[] = Array.from({ length: emberCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(0.18 + Math.random() * 0.28),
      vx: (Math.random() - 0.5) * 0.22,
      size: 2.2 + Math.random() * 2.5,
      alpha: 0.14 + Math.random() * 0.22,
      isHeart: i % 3 === 0,
    }));

    let rafId = 0;

    const drawHeart = (x: number, y: number, size: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(225, 29, 72, ${alpha})`;
      ctx.beginPath();
      const s = size * 0.85;
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.15, s * 0.65, 0, s * 1.35);
      ctx.bezierCurveTo(s * 1.15, s * 0.65, s, -s * 0.4, 0, s * 0.35);
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.phase += star.speed;
        }
        const twinkle = 0.55 + 0.45 * Math.sin(star.phase);
        ctx.fillStyle = `rgba(${star.tint}, ${star.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        const isWarm = intensityRef.current === 'warm';
        for (const ember of embers) {
          ember.y += ember.vy * (isWarm ? 1.25 : 0.85);
          ember.x += ember.vx + Math.sin(ember.y * 0.01) * 0.12;
          if (ember.y < -20) {
            ember.y = height + 20;
            ember.x = Math.random() * width;
          }
          if (ember.isHeart) {
            drawHeart(ember.x, ember.y, ember.size * 1.35, ember.alpha * (isWarm ? 1.25 : 0.7));
          } else {
            ctx.fillStyle = `rgba(212, 175, 55, ${ember.alpha * (isWarm ? 1.2 : 0.8)})`;
            ctx.beginPath();
            ctx.arc(ember.x, ember.y, ember.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [paused]);

  if (paused) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
