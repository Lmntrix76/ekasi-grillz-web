import { useEffect, useRef } from "react";

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  gold: boolean;
}

interface EmberCanvasProps {
  /** Particles per 10,000 px² of canvas area (default 0.06) */
  density?: number;
  className?: string;
}

/**
 * Lightweight canvas particle layer — glowing embers rising like sparks
 * off a braai. Pointer-events disabled; purely decorative.
 */
export function EmberCanvas({ density = 0.06, className }: EmberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Respect reduced-motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let embers: Ember[] = [];
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      w = rect?.width ?? window.innerWidth;
      h = rect?.height ?? window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (): Ember => {
      const maxLife = 180 + Math.random() * 220;
      return {
        x: Math.random() * w,
        y: h + 10 + Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.35 + Math.random() * 0.9),
        r: 0.6 + Math.random() * 1.9,
        life: 0,
        maxLife,
        gold: Math.random() < 0.25,
      };
    };

    resize();
    const target = Math.max(14, Math.floor((w * h * density) / 10000));
    embers = Array.from({ length: target }, () => {
      const e = spawn();
      e.y = Math.random() * h; // pre-scatter on first paint
      e.life = Math.random() * e.maxLife;
      return e;
    });

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.life++;
        e.x += e.vx + Math.sin((e.life + i * 13) * 0.02) * 0.25;
        e.y += e.vy;
        if (e.life >= e.maxLife || e.y < -12) embers[i] = spawn();

        const t = e.life / e.maxLife;
        const alpha = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
        const flicker = 0.75 + Math.sin(e.life * 0.22 + i) * 0.25;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = e.gold
          ? `rgba(255, 215, 64, ${(alpha * flicker * 0.85).toFixed(3)})`
          : `rgba(255, 92, 28, ${(alpha * flicker * 0.9).toFixed(3)})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = e.gold ? "rgba(255,215,64,0.6)" : "rgba(255,69,0,0.65)";
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}
    />
  );
}
