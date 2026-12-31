import React, { useEffect, useRef } from 'react';

export function StudioCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
        dotRef.current.style.left = `${mouseX}px`;
        dotRef.current.style.top = `${mouseY}px`;
      }
      if (ringRef.current) ringRef.current.style.opacity = '1';

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
      if (target && ringRef.current && textRef.current) {
        ringRef.current.classList.add('is-hover');
        textRef.current.textContent = target.getAttribute('data-cursor') || '';
      } else if (ringRef.current && textRef.current) {
        ringRef.current.classList.remove('is-hover');
        textRef.current.textContent = '';
      }
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} id="studio-cursor-dot" className="studio-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} id="studio-cursor-ring" className="studio-cursor-ring" aria-hidden="true">
        <span ref={textRef} id="studio-cursor-text" className="studio-cursor-label" />
      </div>
    </>
  );
}
