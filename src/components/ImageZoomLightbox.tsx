import React, { useEffect, useRef, useState } from 'react';
import { SafeImage } from './SafeImage';

export interface LightboxPayload {
  title: string;
  images: string[];
  labels: string[];
  initialIndex: number;
  kind: 'photo' | 'floorplan';
  dwgCode?: string;
  areaLabel?: string;
}

interface ImageZoomLightboxProps {
  payload: LightboxPayload | null;
  onClose: () => void;
}

function getTouchDistance(touches: React.TouchList): number {
  if (touches.length < 2) return 0;
  const dx = touches[0].clientX - touches[1].clientX;
  const dy = touches[0].clientY - touches[1].clientY;
  return Math.hypot(dx, dy);
}

export function ImageZoomLightbox({ payload, onClose }: ImageZoomLightboxProps) {
  const [index, setIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const thumbsRef = useRef<HTMLDivElement>(null);

  const scaleRef = useRef(1);
  const offsetRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
  });
  const pinchRef = useRef({
    startDist: 0,
    startScale: 1,
  });
  const swipeRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
  });
  const lastTapRef = useRef(0);

  const applyScale = (nextScale: number) => {
    const clamped = Math.min(5, Math.max(1, Number(nextScale) || 1));
    scaleRef.current = clamped;
    setScale(clamped);
    if (clamped <= 1.01) {
      scaleRef.current = 1;
      offsetRef.current = { x: 0, y: 0 };
      setScale(1);
      setOffset({ x: 0, y: 0 });
    }
  };

  useEffect(() => {
    if (!payload) return;
    setIndex(payload.initialIndex || 0);
    scaleRef.current = 1;
    offsetRef.current = { x: 0, y: 0 };
    setScale(1);
    setOffset({ x: 0, y: 0 });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && payload.kind === 'photo' && payload.images.length > 1) {
        setIndex((i) => (i + 1) % payload.images.length);
        scaleRef.current = 1;
        offsetRef.current = { x: 0, y: 0 };
        setScale(1);
        setOffset({ x: 0, y: 0 });
      }
      if (e.key === 'ArrowLeft' && payload.kind === 'photo' && payload.images.length > 1) {
        setIndex((i) => (i - 1 + payload.images.length) % payload.images.length);
        scaleRef.current = 1;
        offsetRef.current = { x: 0, y: 0 };
        setScale(1);
        setOffset({ x: 0, y: 0 });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [payload, onClose]);

  useEffect(() => {
    if (!thumbsRef.current) return;
    const activeBtn = thumbsRef.current.querySelector<HTMLElement>(
      `[data-zoom-thumb-index="${index}"]`
    );
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [index]);

  if (!payload) return null;

  const isFloorplan = payload.kind === 'floorplan';
  const total = isFloorplan ? 1 : Math.max(1, payload.images.length);
  const currentImg = payload.images[index] || payload.images[0] || '';
  const currentTitle = isFloorplan
    ? '2D Floor Plan'
    : payload.labels[index] || `Angle 0${index + 1}`;
  const progressPct = total > 0 ? ((index + 1) / total) * 100 : 100;

  const goToSlide = (nextIdx: number) => {
    if (!payload.images.length) return;
    const len = payload.images.length;
    setIndex(((Number(nextIdx) || 0) % len + len) % len);
    scaleRef.current = 1;
    offsetRef.current = { x: 0, y: 0 };
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (
      scaleRef.current <= 1 &&
      !isFloorplan &&
      payload.images.length > 1 &&
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
    ) {
      if (e.deltaX > 24) goToSlide(index + 1);
      else if (e.deltaX < -24) goToSlide(index - 1);
      return;
    }
    applyScale(scaleRef.current + (e.deltaY < 0 ? 0.25 : -0.25));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      dragRef.current.active = false;
      swipeRef.current.active = false;
      pinchRef.current.startDist = getTouchDistance(e.touches);
      pinchRef.current.startScale = scaleRef.current;
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        applyScale(scaleRef.current > 1 ? 1 : 2.25);
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;
      if (scaleRef.current > 1) {
        dragRef.current = {
          active: true,
          startX: e.touches[0].clientX - offsetRef.current.x,
          startY: e.touches[0].clientY - offsetRef.current.y,
        };
        swipeRef.current.active = false;
      } else {
        swipeRef.current = {
          active: true,
          startX: e.touches[0].clientX,
          startY: e.touches[0].clientY,
        };
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchRef.current.startDist > 0) {
      const dist = getTouchDistance(e.touches);
      applyScale(pinchRef.current.startScale * (dist / pinchRef.current.startDist));
    } else if (e.touches.length === 1 && dragRef.current.active && scaleRef.current > 1) {
      const next = {
        x: e.touches[0].clientX - dragRef.current.startX,
        y: e.touches[0].clientY - dragRef.current.startY,
      };
      offsetRef.current = next;
      setOffset(next);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) pinchRef.current.startDist = 0;
    if (
      swipeRef.current.active &&
      e.changedTouches.length &&
      !isFloorplan &&
      payload.images.length > 1
    ) {
      const dx = e.changedTouches[0].clientX - swipeRef.current.startX;
      const dy = e.changedTouches[0].clientY - swipeRef.current.startY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        goToSlide(dx < 0 ? index + 1 : index - 1);
      }
    }
    if (e.touches.length === 0) {
      dragRef.current.active = false;
      swipeRef.current.active = false;
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    if (scaleRef.current > 1) {
      dragRef.current = {
        active: true,
        startX: e.clientX - offsetRef.current.x,
        startY: e.clientY - offsetRef.current.y,
      };
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    } else if (!isFloorplan && payload.images.length > 1) {
      swipeRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
      };
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || !dragRef.current.active) return;
    const next = {
      x: e.clientX - dragRef.current.startX,
      y: e.clientY - dragRef.current.startY,
    };
    offsetRef.current = next;
    setOffset(next);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (
      e.pointerType !== 'touch' &&
      swipeRef.current.active &&
      scaleRef.current <= 1 &&
      !isFloorplan &&
      payload.images.length > 1
    ) {
      const dx = e.clientX - swipeRef.current.startX;
      if (Math.abs(dx) > 60) {
        goToSlide(dx < 0 ? index + 1 : index - 1);
      }
    }
    dragRef.current.active = false;
    swipeRef.current.active = false;
  };

  return (
    <div
      id="image-zoom-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Full Image Zoom Viewer"
      className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-2xl flex flex-col select-none"
    >
      <div className="relative z-20 shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#03060C] border-b border-white/25 text-white shadow-[0_10px_28px_rgba(0,0,0,0.85)]">
        <div className="min-w-0">
          <div
            id="zoom-lightbox-title"
            className="font-display-tight text-sm sm:text-base font-semibold uppercase tracking-wide text-white truncate [text-shadow:0_1px_2px_rgba(0,0,0,0.9)]"
          >
            {currentTitle}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            id="zoom-lightbox-close-btn"
            aria-label="Close zoom viewer"
            onClick={onClose}
            className="touch-target w-11 h-11 bg-white text-[#03060C] font-semibold hover:bg-[#DEC8A8] transition-colors cursor-pointer inline-flex items-center justify-center"
          >
            &#10005;
          </button>
        </div>
      </div>

      <div
        id="zoom-lightbox-stage"
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="flex-1 w-full min-h-0 overflow-hidden bg-[#050A14] relative flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
      >
        <div
          id="zoom-lightbox-canvas"
          className="transition-transform duration-75 ease-out will-change-transform flex items-center justify-center w-full h-full"
          style={{
            transform: `translate3d(${Math.round(offset.x)}px, ${Math.round(offset.y)}px, 0) scale(${scale.toFixed(2)})`,
          }}
        >
          {isFloorplan ? (
            <svg
              viewBox="0 0 1200 750"
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-full max-w-6xl"
              aria-label="2D Architectural Floor Plan Plate"
            >
              <defs>
                <pattern id="lbFpGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#6E9BE0" strokeOpacity="0.2" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="1200" height="750" fill="#0B1933" />
              <rect width="1200" height="750" fill="url(#lbFpGrid)" />
              <rect x="80" y="60" width="1040" height="630" fill="none" stroke="#DEC8A8" strokeWidth="2.5" />
              <rect x="115" y="95" width="460" height="330" fill="none" stroke="#6E9BE0" strokeWidth="1.8" />
              <rect x="605" y="95" width="480" height="210" fill="none" stroke="#6E9BE0" strokeWidth="1.8" />
              <rect x="115" y="455" width="310" height="200" fill="none" stroke="#DEC8A8" strokeWidth="1.5" />
              <rect x="455" y="455" width="310" height="200" fill="none" stroke="#6E9BE0" strokeWidth="1.5" />
              <rect x="795" y="335" width="290" height="320" fill="none" stroke="#DEC8A8" strokeWidth="1.5" strokeDasharray="8 5" />
              <line x1="60" y1="375" x2="1140" y2="375" stroke="#DEC8A8" strokeWidth="1" strokeDasharray="10 6" strokeOpacity="0.65" />
              <line x1="600" y1="40" x2="600" y2="710" stroke="#DEC8A8" strokeWidth="1" strokeDasharray="10 6" strokeOpacity="0.65" />
              <text x="115" y="48" fill="#DEC8A8" fontFamily="Michroma, sans-serif" fontSize="16" letterSpacing="3">
                {payload.dwgCode || 'PLAN · 1:50'} · {payload.areaLabel || ''}
              </text>
              <text x="140" y="135" fill="#F6F2EA" fontFamily="Michroma, sans-serif" fontSize="15" letterSpacing="2">
                PRIMARY LIVING &amp; ARRIVAL AXIS
              </text>
              <text x="630" y="135" fill="#F6F2EA" fontFamily="Michroma, sans-serif" fontSize="15" letterSpacing="2">
                DINING &amp; KITCHEN CORE
              </text>
              <text x="140" y="495" fill="#DEC8A8" fontFamily="Michroma, sans-serif" fontSize="14" letterSpacing="2">
                PRIVATE SUITE 01
              </text>
              <text x="480" y="495" fill="#6E9BE0" fontFamily="Michroma, sans-serif" fontSize="14" letterSpacing="2">
                PRIVATE SUITE 02
              </text>
              <text x="820" y="375" fill="#DEC8A8" fontFamily="Michroma, sans-serif" fontSize="14" letterSpacing="2">
                TERRACE / SETBACK
              </text>
              <text x="820" y="675" fill="#6E9BE0" fontFamily="Michroma, sans-serif" fontSize="13" letterSpacing="2">
                2D FLOOR PLAN · CLIENT CAD SLOT READY
              </text>
            </svg>
          ) : (
            <SafeImage
              src={currentImg}
              alt={currentTitle}
              draggable={false}
              className="w-full h-full object-contain"
            />
          )}
        </div>
      </div>

      {!isFloorplan && total > 1 && (
        <div
          id="zoom-lightbox-bottom-bar"
          className="relative z-20 shrink-0 bg-[#03060C] border-t border-white/20 px-4 py-3 space-y-2.5"
        >
          <div
            ref={thumbsRef}
            id="zoom-lightbox-thumbs"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Project image angles"
          >
            {payload.images.map((src, i) => {
              const isActive = i === index;
              return (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-zoom-thumb-index={i}
                  onClick={() => goToSlide(i)}
                  className={`shrink-0 w-16 h-11 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                    isActive
                      ? 'border-[#DEC8A8] opacity-100 scale-105'
                      : 'border-white/20 opacity-55 hover:opacity-90'
                  }`}
                >
                  <SafeImage
                    src={src}
                    alt={payload.labels[i] || `Angle 0${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
          <div className="relative h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
            <div
              id="zoom-lightbox-progress-bar"
              className="h-full bg-[#DEC8A8] rounded-full transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
