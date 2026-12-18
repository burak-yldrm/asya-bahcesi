import { useEffect, useRef } from 'react';
import type { ActiveSeason } from '../utils/seasonUtils';
import type { ActiveTheme } from '../utils/themeUtils';

interface FloatingPetalsProps {
  enabled: boolean;
  goldenBoost?: boolean;
  theme?: ActiveTheme;
  season?: ActiveSeason;
}

type ParticleShape = 'petal' | 'leaf' | 'snow' | 'daisy';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swayAmp: number;
  swaySpeed: number;
  swayOffset: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  color: string;
  shape: ParticleShape;
}

interface Firefly {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
  driftX: number;
  driftY: number;
}

function getSeasonPalette(
  season: ActiveSeason,
  theme: ActiveTheme,
  goldenBoost: boolean
): { colors: string[]; shape: ParticleShape } {
  if (goldenBoost) {
    return {
      shape: 'petal',
      colors: [
        'rgba(229, 192, 120, 0.62)',
        'rgba(232, 162, 174, 0.58)',
        'rgba(244, 218, 166, 0.54)',
        'rgba(238, 198, 206, 0.55)',
      ],
    };
  }

  const isDark = theme !== 'day';

  switch (season) {
    case 'spring':
      return {
        shape: 'petal',
        colors: isDark
          ? [
              'rgba(236, 186, 198, 0.44)',
              'rgba(245, 208, 214, 0.38)',
              'rgba(182, 208, 192, 0.34)',
            ]
          : [
              'rgba(232, 174, 184, 0.58)',
              'rgba(244, 206, 212, 0.55)',
              'rgba(182, 197, 178, 0.44)',
            ],
      };

    case 'summer':
      return {
        shape: 'daisy',
        colors: isDark
          ? [
              'rgba(246, 224, 168, 0.42)',
              'rgba(255, 245, 220, 0.36)',
              'rgba(228, 196, 128, 0.40)',
            ]
          : [
              'rgba(232, 192, 114, 0.52)',
              'rgba(248, 232, 182, 0.56)',
              'rgba(218, 196, 152, 0.46)',
            ],
      };

    case 'autumn':
      return {
        shape: 'leaf',
        colors: isDark
          ? [
              'rgba(222, 148, 102, 0.46)',
              'rgba(214, 172, 108, 0.44)',
              'rgba(196, 112, 118, 0.42)',
            ]
          : [
              'rgba(204, 126, 82, 0.55)',
              'rgba(214, 164, 92, 0.52)',
              'rgba(182, 102, 108, 0.48)',
              'rgba(166, 132, 92, 0.45)',
            ],
      };

    case 'winter':
      return {
        shape: 'snow',
        colors: isDark
          ? [
              'rgba(240, 246, 252, 0.58)',
              'rgba(220, 234, 246, 0.48)',
              'rgba(246, 240, 232, 0.44)',
            ]
          : [
              'rgba(184, 198, 214, 0.58)',
              'rgba(202, 214, 226, 0.52)',
              'rgba(220, 228, 238, 0.55)',
            ],
      };
  }
}

/**
 * Mevsime (İlkbahar kiraz çiçekleri, Yaz papatya/güneş, Sonbahar yaprakları, Kış kar taneleri)
 * ve günün saatine (akşam/gece ateşböcekleri) otomatik uyum sağlayan atmosfer kanvası.
 */
export function FloatingPetals({
  enabled,
  goldenBoost = false,
  theme = 'day',
  season = 'spring',
}: FloatingPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const { colors, shape } = getSeasonPalette(season, theme, goldenBoost);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const baseCount = shape === 'snow' ? 24 : 16;
    const particleCount = width < 640 ? Math.round(baseCount * 0.65) : goldenBoost ? 22 : baseCount;

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: shape === 'snow' ? 2.2 + Math.random() * 4 : 5 + Math.random() * 6.5,
      speedY: shape === 'snow' ? 0.35 + Math.random() * 0.55 : 0.24 + Math.random() * 0.42,
      swayAmp: shape === 'leaf' ? 0.65 + Math.random() * 0.85 : 0.35 + Math.random() * 0.65,
      swaySpeed: 0.008 + Math.random() * 0.012,
      swayOffset: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * (shape === 'leaf' ? 0.022 : 0.014),
      opacity: 0.45 + Math.random() * 0.45,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape,
    }));

    const fireflyCount =
      theme === 'night'
        ? width < 640
          ? 14
          : 22
        : theme === 'evening' || season === 'summer'
          ? 10
          : 0;

    const fireflies: Firefly[] = Array.from({ length: fireflyCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.3 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2,
      speed: 0.018 + Math.random() * 0.025,
      driftX: (Math.random() - 0.5) * 0.16,
      driftY: -0.08 - Math.random() * 0.12,
    }));

    let tick = 0;

    const drawParticle = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.strokeStyle = p.color;

      if (p.shape === 'snow') {
        if (p.size > 4.2) {
          // Delicate 6-arm crystal snowflake
          ctx.lineWidth = 1;
          for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(-p.size, 0);
            ctx.lineTo(p.size, 0);
            ctx.stroke();
            ctx.rotate(Math.PI / 3);
          }
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (p.shape === 'leaf') {
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 1.15);
        ctx.quadraticCurveTo(p.size * 0.95, -p.size * 0.2, 0, p.size * 1.15);
        ctx.quadraticCurveTo(-p.size * 0.95, -p.size * 0.2, 0, -p.size * 1.15);
        ctx.fill();
      } else {
        // Petal / daisy petal
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.85,
          -p.size * 0.65,
          p.size * 0.75,
          p.size * 0.65,
          0,
          p.size
        );
        ctx.bezierCurveTo(
          -p.size * 0.75,
          p.size * 0.65,
          -p.size * 0.85,
          -p.size * 0.65,
          0,
          -p.size
        );
        ctx.fill();
      }

      ctx.restore();
    };

    const drawFirefly = (f: Firefly) => {
      const glow = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(tick * f.speed + f.phase));
      ctx.save();
      ctx.globalAlpha = glow * (theme === 'night' ? 0.75 : 0.45);
      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 4.2);
      if (theme === 'night') {
        grad.addColorStop(0, 'rgba(246, 236, 198, 1)');
        grad.addColorStop(0.4, 'rgba(218, 226, 186, 0.45)');
        grad.addColorStop(1, 'rgba(218, 226, 186, 0)');
      } else {
        grad.addColorStop(0, 'rgba(255, 222, 168, 0.95)');
        grad.addColorStop(0.45, 'rgba(235, 178, 134, 0.35)');
        grad.addColorStop(1, 'rgba(235, 178, 134, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius * 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      if (document.hidden) {
        animationId = window.requestAnimationFrame(render);
        return;
      }

      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (const f of fireflies) {
        f.x += f.driftX + Math.sin(tick * 0.01 + f.phase) * 0.14;
        f.y += f.driftY;
        if (f.y < -20) {
          f.y = height + 20;
          f.x = Math.random() * width;
        }
        if (f.x > width + 20) f.x = -20;
        if (f.x < -20) f.x = width + 20;
        drawFirefly(f);
      }

      for (const p of particles) {
        p.y += p.speedY;
        p.x += Math.sin(tick * p.swaySpeed + p.swayOffset) * p.swayAmp;
        p.rotation += p.rotSpeed;

        if (p.y > height + 24) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        drawParticle(p);
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled, goldenBoost, theme, season]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="floating-petals-canvas"
      data-season={season}
      aria-hidden="true"
    />
  );
}
