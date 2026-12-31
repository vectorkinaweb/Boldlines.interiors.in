import React, { useRef, useState } from 'react';
import { ProjectItem, sanitizeImageSrc, sanitizeSafeUrl } from '../data/studioData';
import { SafeImage } from './SafeImage';
import { LightboxPayload } from './ImageZoomLightbox';

interface MultiAngleGalleryProps {
  project: ProjectItem;
  galleryUid: string;
  aspectClass?: string;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function MultiAngleGallery({
  project,
  galleryUid,
  aspectClass = 'aspect-[16/10]',
  onOpenLightbox,
}: MultiAngleGalleryProps) {
  const imgs = (Array.isArray(project.images) ? project.images : []).filter((s) => Boolean(sanitizeImageSrc(s)));
  const labels = Array.isArray(project.imageLabels) ? project.imageLabels : [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [mode, setMode] = useState<'photos' | 'floorplan' | 'view360'>('photos');
  const tourUrl01 =
    sanitizeSafeUrl(project.view3dUrl) ||
    'https://kuula.co/share/collection/7Xj1Y?logo=1&info=1&fs=1&vr=0&gyro=0&autorotate=0.02&thumbs=1&alpha=0.60';
  const tourUrl02 =
    'https://kuula.co/share/collection/7119W?logo=1&info=1&fs=1&vr=0&zoom=1&autorotate=-0.01&thumbs=2&alpha=0.60&inst=0';
  const [activeTourUrl, setActiveTourUrl] = useState(tourUrl01);
  const [stageHeight, setStageHeight] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const fp = project.floorPlan || {
    dwgCode: project.drawingSpec,
    areaLabel: `${project.projectType} · ${project.location}`,
    imageUrl: '',
    caption: 'Measured 2D architectural layout plan ready for client floor-plan attachment.',
  };
  const fpImgSrc = sanitizeImageSrc(fp.imageUrl);
  const primaryCaption = labels[activeIdx] || `${project.title} — Primary Architectural Frame`;

  const handleResizeStart = (e: React.PointerEvent) => {
    e.preventDefault();
    const startY = e.clientY;
    const startH = stageRef.current?.getBoundingClientRect().height || 420;
    const onMove = (ev: PointerEvent) => {
      const next = Math.min(820, Math.max(260, startH + (ev.clientY - startY)));
      setStageHeight(next);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const zoomIcon = (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-1 p-1 bg-marble/80 border border-charcoal/15 rounded-lg"
          role="tablist"
          aria-label="Switch between project views, 2D floor plan, and 360° virtual tour"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'photos'}
            onClick={() => setMode('photos')}
            className={`px-3 py-1.5 rounded-md text-[10px] font-display-tight font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
              mode === 'photos'
                ? 'bg-[#101D36] text-[#F6F2EA]'
                : 'bg-transparent text-[#101D36]/75 hover:bg-[#101D36] hover:text-[#F6F2EA]'
            }`}
          >
            Views ({imgs.length || 1})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'floorplan'}
            onClick={() => setMode('floorplan')}
            className={`px-3 py-1.5 rounded-md text-[10px] font-display-tight font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
              mode === 'floorplan'
                ? 'bg-[#101D36] text-[#F6F2EA]'
                : 'bg-transparent text-[#101D36]/75 hover:bg-[#101D36] hover:text-[#F6F2EA]'
            }`}
          >
            2D Floor Plan
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'view360'}
            onClick={() => setMode('view360')}
            className={`px-3 py-1.5 rounded-md text-[10px] font-display-tight font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
              mode === 'view360'
                ? 'bg-[#101D36] text-[#F6F2EA]'
                : 'bg-transparent text-[#101D36]/75 hover:bg-[#101D36] hover:text-[#F6F2EA]'
            }`}
          >
            360° View
          </button>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-stonegray hidden sm:inline">
          {fp.dwgCode}
        </span>
      </div>

      <div
        ref={stageRef}
        style={stageHeight ? { height: `${stageHeight}px` } : undefined}
        className={`overflow-hidden rounded-xl bg-marble border border-charcoal/14 ${
          stageHeight ? '' : aspectClass
        } relative transition-[height] duration-75`}
      >
        {mode !== 'view360' && (
          <button
            type="button"
            onClick={() => setMode('view360')}
            aria-label={`Open 360° Virtual Tour for ${project.title}`}
            title="Open 360° Virtual Tour"
            className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#101D36]/92 hover:bg-walnut text-alabaster border border-warmsand/45 backdrop-blur-xs shadow-[0_6px_18px_rgba(10,19,36,0.35)] transition-colors cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            <span className="font-display-tight text-[10px] font-semibold uppercase tracking-[0.16em] text-warmsand">
              360° View
            </span>
          </button>
        )}

        {mode === 'photos' && (
          <div className="w-full h-full relative">
            <SafeImage
              src={imgs[activeIdx] || imgs[0] || ''}
              alt={primaryCaption}
              loading="eager"
              className="w-full h-full object-cover object-center transition-opacity duration-300"
            />
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  title: project.title,
                  images: imgs,
                  labels,
                  initialIndex: activeIdx,
                  kind: 'photo',
                })
              }
              aria-label="Open full zoom viewer for photo"
              title="Full zoom"
              className="absolute bottom-3 right-3 z-20 p-1.5 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] hover:scale-110 active:scale-95 transition-transform cursor-pointer focus:outline-none"
            >
              {zoomIcon}
            </button>
          </div>
        )}

        {mode === 'floorplan' && (
          <div className="w-full h-full bg-[#0B1933] text-alabaster relative overflow-hidden">
            <div className="w-full h-full flex items-center justify-center">
              {fpImgSrc ? (
                <SafeImage
                  src={fpImgSrc}
                  alt={`${project.title} — 2D Floor Plan`}
                  className="w-full h-full object-contain bg-[#F6F2EA] p-4"
                />
              ) : (
                <svg
                  viewBox="0 0 1200 750"
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-full p-4 sm:p-6"
                  aria-label="2D Architectural Floor Plan Plate"
                >
                  <defs>
                    <pattern id={`fpGrid-${galleryUid}`} width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#6E9BE0" strokeOpacity="0.2" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="1200" height="750" fill="#0B1933" />
                  <rect width="1200" height="750" fill={`url(#fpGrid-${galleryUid})`} />
                  <rect x="80" y="60" width="1040" height="630" fill="none" stroke="#DEC8A8" strokeWidth="2.5" />
                  <rect x="115" y="95" width="460" height="330" fill="none" stroke="#6E9BE0" strokeWidth="1.8" />
                  <rect x="605" y="95" width="480" height="210" fill="none" stroke="#6E9BE0" strokeWidth="1.8" />
                  <rect x="115" y="455" width="310" height="200" fill="none" stroke="#DEC8A8" strokeWidth="1.5" />
                  <rect x="455" y="455" width="310" height="200" fill="none" stroke="#6E9BE0" strokeWidth="1.5" />
                  <rect x="795" y="335" width="290" height="320" fill="none" stroke="#DEC8A8" strokeWidth="1.5" strokeDasharray="8 5" />
                  <line x1="60" y1="375" x2="1140" y2="375" stroke="#DEC8A8" strokeWidth="1" strokeDasharray="10 6" strokeOpacity="0.65" />
                  <line x1="600" y1="40" x2="600" y2="710" stroke="#DEC8A8" strokeWidth="1" strokeDasharray="10 6" strokeOpacity="0.65" />
                  <text x="115" y="48" fill="#DEC8A8" fontFamily="monospace" fontSize="16" letterSpacing="3">
                    {fp.dwgCode} · {fp.areaLabel}
                  </text>
                  <text x="140" y="135" fill="#F6F2EA" fontFamily="monospace" fontSize="15" letterSpacing="2">
                    PRIMARY LIVING &amp; ARRIVAL AXIS
                  </text>
                  <text x="630" y="135" fill="#F6F2EA" fontFamily="monospace" fontSize="15" letterSpacing="2">
                    DINING &amp; KITCHEN CORE
                  </text>
                  <text x="140" y="495" fill="#DEC8A8" fontFamily="monospace" fontSize="14" letterSpacing="2">
                    PRIVATE SUITE 01
                  </text>
                  <text x="480" y="495" fill="#6E9BE0" fontFamily="monospace" fontSize="14" letterSpacing="2">
                    PRIVATE SUITE 02
                  </text>
                  <text x="820" y="375" fill="#DEC8A8" fontFamily="monospace" fontSize="14" letterSpacing="2">
                    TERRACE / SETBACK
                  </text>
                  <text x="820" y="675" fill="#6E9BE0" fontFamily="monospace" fontSize="13" letterSpacing="2">
                    2D FLOOR PLAN · CLIENT CAD SLOT READY
                  </text>
                </svg>
              )}
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  title: project.title,
                  images: imgs,
                  labels,
                  initialIndex: 0,
                  kind: 'floorplan',
                  dwgCode: fp.dwgCode,
                  areaLabel: fp.areaLabel,
                })
              }
              aria-label="Open full zoom viewer for 2D floor plan"
              title="Full zoom"
              className="absolute bottom-3 right-3 z-20 p-1.5 text-warmsand drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] hover:scale-110 active:scale-95 transition-transform cursor-pointer focus:outline-none"
            >
              {zoomIcon}
            </button>
          </div>
        )}

        {mode === 'view360' && (
          <div className="w-full h-full bg-[#0B1933] text-alabaster relative">
            <iframe
              src={activeTourUrl}
              title={`360° Virtual Tour — ${project.title}`}
              allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
              allowFullScreen
              loading="lazy"
              className="w-full h-full border-0"
            />
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="pointer-events-auto inline-flex items-center gap-1 p-1 rounded-lg bg-[#101D36]/95 border border-warmsand/45 backdrop-blur-xs">
                <button
                  type="button"
                  onClick={() => setActiveTourUrl(tourUrl01)}
                  className={`px-3 py-1 rounded-md font-mono text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer ${
                    activeTourUrl === tourUrl01 ? 'bg-white text-charcoal' : 'text-alabaster hover:text-white'
                  }`}
                >
                  Space - 1
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTourUrl(tourUrl02)}
                  className={`px-3 py-1 rounded-md font-mono text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer ${
                    activeTourUrl === tourUrl02 ? 'bg-white text-charcoal' : 'text-alabaster hover:text-white'
                  }`}
                >
                  2
                </button>
              </div>
              <a
                href={activeTourUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto px-3 py-1.5 rounded bg-white text-charcoal hover:bg-warmsand border border-charcoal/20 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
              >
                Fullscreen 360° &#8599;
              </a>
            </div>
          </div>
        )}
      </div>

      {mode === 'view360' && (
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="horizontal"
          aria-label="Drag up or down to resize 360 view height"
          onPointerDown={handleResizeStart}
          className="group w-full py-1.5 flex items-center justify-center gap-2.5 cursor-ns-resize touch-none select-none rounded-lg border border-charcoal/12 bg-white/80 hover:border-walnut transition-colors"
        >
          <span className="w-10 h-1 rounded-full bg-charcoal/25 group-hover:bg-walnut transition-colors" aria-hidden="true" />
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-stonegray group-hover:text-walnut">
            Drag to Resize
          </span>
          <span className="w-10 h-1 rounded-full bg-charcoal/25 group-hover:bg-walnut transition-colors" aria-hidden="true" />
        </div>
      )}

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-3 pt-1 border-b border-charcoal/12 pb-2 text-xs text-charcoal">
          <span className="font-medium truncate">
            {mode === 'floorplan' ? `${fp.dwgCode} · ${fp.areaLabel}` : primaryCaption}
          </span>
          <span className="font-tech text-[9.5px] tracking-[0.14em] text-walnut shrink-0">
            {String(activeIdx + 1).padStart(2, '0')} / {String(imgs.length || 1).padStart(2, '0')}
          </span>
        </div>
        <div className="px-1 text-[11px] text-stonegray font-mono">{fp.caption}</div>
      </div>

      {mode === 'photos' && imgs.length > 1 && (
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3" role="tablist" aria-label="Select architectural view angle">
          {imgs.map((src, idx) => {
            const lbl = labels[idx] || `Angle 0${idx + 1}`;
            const isActive = idx === activeIdx;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`group text-left focus:outline-none cursor-pointer transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                }`}
              >
                <div
                  className={`overflow-hidden rounded-lg bg-marble aspect-[16/10] border-b-2 ${
                    isActive ? 'border-walnut' : 'border-transparent'
                  }`}
                >
                  <SafeImage src={src} alt={lbl} className="w-full h-full object-cover" />
                </div>
                <span className="block pt-1.5 text-[10px] uppercase tracking-[0.14em] text-stonegray truncate">
                  0{idx + 1} · {lbl.replace(/^Angle\s*\d+\s*·\s*/i, '')}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
