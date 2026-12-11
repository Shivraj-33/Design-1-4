import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../MotionPrimitives';

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  secondary: boolean;
}

export function MolecularCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || reducedMotion) return;

    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, active: false };
    let nodes: ParticleNode[] = [];

    const readColors = () => {
      const style = getComputedStyle(document.documentElement);
      const p1 = style.getPropertyValue('--canvas-particle').trim() || '45, 212, 191';
      const p2 = style.getPropertyValue('--canvas-secondary').trim() || '139, 92, 246';
      return { p1, p2 };
    };

    let colors = readColors();

    const initNodes = () => {
      const count = Math.min(54, Math.max(26, Math.floor((width * height) / 26000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: 1.3 + (idx % 3) * 0.65,
        secondary: idx % 4 === 0,
      }));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const themeObserver = new MutationObserver(() => {
      colors = readColors();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-mode'],
    });

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = mouse.x >= 0 && mouse.x <= width && mouse.y >= 0 && mouse.y <= height;
    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    const drawFrame = () => {
      animId = window.requestAnimationFrame(drawFrame);
      if (!isVisible || document.hidden) return;

      ctx.clearRect(0, 0, width, height);

      const linkDist = 148;
      const mouseDist = 185;

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];

        if (mouse.active) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < mouseDist) {
            const pull = ((mouseDist - dist) / mouseDist) * 0.018;
            node.vx += (dx / dist) * pull;
            node.vy += (dy / dist) * pull;
          }
        }

        node.vx *= 0.992;
        node.vy *= 0.992;
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
        node.x = Math.max(0, Math.min(width, node.x));
        node.y = Math.max(0, Math.min(height, node.y));

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dist = Math.hypot(node.x - other.x, node.y - other.y);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.24;
            ctx.strokeStyle = `rgba(${node.secondary ? colors.p2 : colors.p1}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const mDist = Math.hypot(mouse.x - node.x, mouse.y - node.y);
          if (mDist < mouseDist) {
            const alpha = (1 - mDist / mouseDist) * 0.38;
            ctx.strokeStyle = `rgba(${colors.p1}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${node.secondary ? colors.p2 : colors.p1}, 0.72)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    animId = window.requestAnimationFrame(drawFrame);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="no-print pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle dual-node Aurora radial gradients */}
      <div
        className="absolute -top-32 -left-24 w-[560px] h-[560px] rounded-full blur-[120px] opacity-40"
        style={{ background: 'radial-gradient(circle, var(--glow-primary), transparent 70%)' }}
      />
      <div
        className="absolute top-1/4 -right-24 w-[520px] h-[520px] rounded-full blur-[130px] opacity-35"
        style={{ background: 'radial-gradient(circle, var(--glow-secondary), transparent 72%)' }}
      />

      {/* Fine hexagonal molecular lattice watermark grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, var(--ink-secondary) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Interactive desktop molecular particle canvas */}
      <canvas ref={canvasRef} className="hidden md:block absolute inset-0 w-full h-full" />
    </div>
  );
}
