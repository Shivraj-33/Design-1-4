import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../MotionPrimitives';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  glowColor?: string;
}

export function SpotlightCard({
  children,
  className = '',
  cursorLabel,
  glowColor = 'var(--glow-primary)',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      data-cursor={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden lab-glass transition-[border-color,transform] duration-200 hover:border-[var(--border-strong)] ${className}`}
    >
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 68%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
  cursorLabel?: string;
}

export function TiltedCard({
  children,
  className = '',
  maxTiltDeg = 4.5,
  cursorLabel,
}: TiltedCardProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !frameRef.current || window.innerWidth < 1024) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * maxTiltDeg * 2;
    const rx = (0.5 - py) * maxTiltDeg * 2;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      ref={frameRef}
      data-cursor={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={`relative ${className}`}
      style={{ perspective: '1100px' }}
    >
      <div
        className="relative h-full w-full transition-transform duration-200 ease-out"
        style={
          reducedMotion
            ? undefined
            : {
                transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                transformStyle: 'preserve-3d',
              }
        }
      >
        {children}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 0.55 : 0,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, var(--glow-primary), transparent 60%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}
