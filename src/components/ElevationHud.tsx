import React, { useEffect, useState } from 'react';

export function ElevationHud({ currentRoute }: { currentRoute: string }) {
  const [hud, setHud] = useState({
    elevation: 'EL +0.00m',
    axis: 'AXIS A · SHOWCASE',
    progress: '00%',
  });

  useEffect(() => {
    const updateHud = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-hud-axis]'));
      let activeAxis = currentRoute === '#/home' ? 'AXIS A · SHOWCASE' : `ROUTE · ${currentRoute.replace('#/', '').toUpperCase().slice(0, 16)}`;
      let activeEl = `EL +${((pct / 100) * 18.6).toFixed(2)}m`;

      const anchorY = window.scrollY + window.innerHeight * 0.35;
      for (const sec of sections) {
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        if (anchorY >= top && anchorY < bottom) {
          activeAxis = sec.getAttribute('data-hud-axis') || activeAxis;
          activeEl = sec.getAttribute('data-hud-el') || activeEl;
          break;
        }
      }
      setHud({
        elevation: activeEl,
        axis: activeAxis,
        progress: `${String(pct).padStart(2, '0')}%`,
      });
    };

    updateHud();
    window.addEventListener('scroll', updateHud, { passive: true });
    window.addEventListener('resize', updateHud, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateHud);
      window.removeEventListener('resize', updateHud);
    };
  }, [currentRoute]);

  return (
    <aside
      id="bl-elevation-hud"
      aria-label="Architectural Elevation Coordinate Datum"
      className="fixed bottom-4 right-4 z-30 hidden sm:flex items-center gap-3 px-3.5 py-2 bg-[#101D36]/92 text-alabaster border border-warmsand/35 backdrop-blur-xs shadow-[0_8px_24px_rgba(10,19,36,0.28)] pointer-events-none select-none"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-warmsand" />
      <span className="font-tech text-[9.5px] tracking-[0.14em] text-warmsand">
        {hud.elevation}
      </span>
      <span className="text-white/25">|</span>
      <span className="font-sans font-bold text-[9.5px] uppercase tracking-[0.14em] text-alabaster/90">
        {hud.axis}
      </span>
      <span className="text-white/25">|</span>
      <span className="font-tech text-[9.5px] tracking-[0.12em] text-brass">{hud.progress}</span>
    </aside>
  );
}
