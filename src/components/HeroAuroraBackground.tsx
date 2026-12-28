'use client';

import React, { useEffect, useRef } from 'react';

export default function HeroAuroraBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || coarsePointer) {
      el.style.setProperty('--spotlight-opacity', '0');
      return;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.42;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let active = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.setProperty('--mx', `${currentX.toFixed(1)}px`);
      el.style.setProperty('--my', `${currentY.toFixed(1)}px`);

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        el.style.setProperty('--spotlight-opacity', '1');
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerLeave = () => {
      active = false;
      el.style.setProperty('--spotlight-opacity', '0');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F7F5FF]"
      style={
        {
          '--mx': '50vw',
          '--my': '40vh',
          '--spotlight-opacity': '0',
        } as React.CSSProperties
      }
    >
      {/* Multi-Tone Brand Aurora Mesh Blobs */}
      <div
        className="aurora-blob-a absolute -left-[12%] -top-[16%] h-[58vmax] w-[58vmax] rounded-full blur-[95px]"
        style={{ background: 'rgba(88, 78, 212, 0.18)' }}
      />
      <div
        className="aurora-blob-b absolute -right-[10%] -top-[12%] h-[52vmax] w-[52vmax] rounded-full blur-[100px]"
        style={{ background: 'rgba(167, 139, 250, 0.22)' }}
      />
      <div
        className="aurora-blob-c absolute bottom-[-18%] left-[12%] h-[48vmax] w-[48vmax] rounded-full blur-[105px]"
        style={{ background: 'rgba(240, 171, 252, 0.14)' }}
      />
      <div
        className="aurora-blob-a absolute bottom-[-14%] right-[4%] h-[44vmax] w-[44vmax] rounded-full blur-[95px]"
        style={{ background: 'rgba(45, 212, 191, 0.14)' }}
      />

      {/* Faint Baseline Architectural Dot-Grid */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(#584ED4 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Mouse-Following Spotlight Illuminating the Dot-Grid */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--spotlight-opacity)',
          backgroundImage: 'radial-gradient(#584ED4 1.15px, transparent 1.15px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(260px circle at var(--mx) var(--my), rgba(0,0,0,0.42) 0%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(260px circle at var(--mx) var(--my), rgba(0,0,0,0.42) 0%, transparent 100%)',
        }}
      />

      {/* Soft ~520px Radial Indigo-Violet Cursor Glow */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--spotlight-opacity)',
          background:
            'radial-gradient(520px circle at var(--mx) var(--my), rgba(88, 78, 212, 0.14) 0%, rgba(167, 139, 250, 0.08) 42%, transparent 72%)',
        }}
      />
    </div>
  );
}
