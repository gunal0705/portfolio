import { useEffect, useRef } from 'react';

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: 'dot' | 'diamond' | 'square';
  colorIdx: number;
  alpha: number;
  depth: number;
}

interface FloatingParticlesProps {
  theme: 'dark' | 'light';
}

export function FloatingParticles({ theme }: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDarkRef = useRef(theme === 'dark');
  isDarkRef.current = theme === 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = isMobile ? 22 : 42;
    const maxLinkDist = isMobile ? 110 : 145;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const kinds: FloatingParticle['kind'][] = ['dot', 'diamond', 'square'];
    const particles: FloatingParticle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.2,
      size: 1.4 + Math.random() * 2.1,
      kind: kinds[idx % kinds.length],
      colorIdx: idx % 3,
      alpha: 0.35 + Math.random() * 0.45,
      depth: 0.4 + Math.random() * 0.8,
    }));

    let scrollY = window.scrollY;
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;

    const drawFrame = () => {
      const dark = isDarkRef.current;
      const palette = dark
        ? ['#00E5FF', '#168BFF', '#B66CFF']
        : ['#009FBD', '#2878E7', '#8050D8'];

      ctx.clearRect(0, 0, width, height);

      // Update positions and compute parallax-shifted coordinates
      const pts = particles.map((p) => {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }
        const py = ((p.y - scrollY * 0.14 * p.depth) % (height + 40) + (height + 40)) % (height + 40) - 20;
        return { p, sx: p.x, sy: py };
      });

      // Subtle connected network lines between nearby points
      ctx.lineWidth = 0.8;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].sx - pts[j].sx;
          const dy = pts[i].sy - pts[j].sy;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const strength = (1 - dist / maxLinkDist) * (dark ? 0.18 : 0.12);
            ctx.strokeStyle = dark
              ? `rgba(0, 229, 255, ${strength.toFixed(3)})`
              : `rgba(40, 120, 231, ${strength.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pts[i].sx, pts[i].sy);
            ctx.lineTo(pts[j].sx, pts[j].sy);
            ctx.stroke();
          }
        }
      }

      // Render tiny geometric floating particles
      for (const { p, sx, sy } of pts) {
        const col = palette[p.colorIdx];
        ctx.save();
        ctx.globalAlpha = dark ? p.alpha : p.alpha * 0.65;
        ctx.fillStyle = col;
        ctx.translate(sx, sy);

        if (p.kind === 'dot') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'diamond') {
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
        } else {
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.1;
          ctx.strokeRect(-p.size, -p.size, p.size * 2, p.size * 2);
        }
        ctx.restore();
      }
    };

    if (reducedMotion) {
      drawFrame();
    } else {
      const tick = () => {
        rafId = requestAnimationFrame(tick);
        if (document.hidden) return;
        drawFrame();
      };
      tick();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />;
}
