import React, { useRef, useState } from 'react';
import { BLUEPRINT_REALITY_STUDIES } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface BlueprintRealitySliderProps {
  onNavigate: (route: string) => void;
}

export function BlueprintRealitySlider({ onNavigate }: BlueprintRealitySliderProps) {
  const [studyId, setStudyId] = useState(BLUEPRINT_REALITY_STUDIES[0].id);
  const [splitPct, setSplitPct] = useState(48);
  const stageRef = useRef<HTMLDivElement>(null);

  const study =
    BLUEPRINT_REALITY_STUDIES.find((s) => s.id === studyId) || BLUEPRINT_REALITY_STUDIES[0];

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setSplitPct(Math.round(Math.min(92, Math.max(8, raw))));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    updateFromClientX(e.clientX);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const onMove = (ev: PointerEvent) => updateFromClientX(ev.clientX);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(8, p - 4));
    if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(92, p + 4));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-charcoal/14 pb-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-walnut font-semibold">
            CAD &#8594; Built Datum
          </div>
          <h3 className="font-display-tight text-xl sm:text-2xl font-semibold uppercase tracking-tight text-charcoal">
            Blueprint to{' '}
            <span className="font-editorial italic font-normal lowercase text-2xl sm:text-3xl text-walnut">
              reality
            </span>{' '}
            Study
          </h3>
        </div>
        <div className="flex items-center gap-5" role="tablist" aria-label="Select Blueprint to Reality study">
          {BLUEPRINT_REALITY_STUDIES.map((item) => {
            const isSelected = item.id === study.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setStudyId(item.id)}
                className={`pb-1.5 text-[11px] font-mono uppercase tracking-[0.18em] border-b-2 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-walnut text-charcoal font-semibold'
                    : 'border-transparent text-stonegray hover:text-walnut'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={stageRef}
        role="slider"
        tabIndex={0}
        aria-label="Drag left or right to compare CAD blueprint and finished interior"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={splitPct}
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        className="bl-compare-stage w-full aspect-[16/9] sm:aspect-[21/9] rounded-xl border border-charcoal/18 bg-[#0B1730] cursor-ew-resize shadow-[0_12px_32px_rgba(16,29,54,0.12)] focus:outline-none focus:ring-2 focus:ring-walnut"
      >
        <SafeImage
          src={study.photoUrl}
          alt={`${study.label} — Finished Space`}
          draggable={false}
          className="w-full h-full object-cover object-center"
        />
        <span className="absolute top-3 right-3 px-2.5 py-1 bg-ink/85 text-warmsand font-tech text-[8.5px] uppercase tracking-[0.14em] pointer-events-none">
          {study.realityLabel}
        </span>
        <div
          className="bl-compare-overlay"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <div className="w-full h-full bg-[#0C1D3A] relative flex items-center justify-center">
            <svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
              <defs>
                <pattern id="blCadGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#6E9BE0" strokeOpacity="0.2" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="1200" height="520" fill="#0B1933" />
              <rect width="1200" height="520" fill="url(#blCadGrid)" />
              <rect x="96" y="64" width="1008" height="392" fill="none" stroke="#DEC8A8" strokeWidth="2" strokeOpacity="0.85" />
              <rect x="124" y="92" width="440" height="336" fill="none" stroke="#6E9BE0" strokeWidth="1.5" />
              <rect x="596" y="92" width="480" height="210" fill="none" stroke="#6E9BE0" strokeWidth="1.5" />
              <line x1="60" y1="260" x2="1140" y2="260" stroke="#DEC8A8" strokeWidth="1" strokeDasharray="10 6" strokeOpacity="0.75" />
              <line x1="600" y1="36" x2="600" y2="484" stroke="#DEC8A8" strokeWidth="1" strokeDasharray="10 6" strokeOpacity="0.75" />
              <line x1="124" y1="446" x2="564" y2="446" stroke="#DEC8A8" strokeWidth="1" strokeOpacity="0.7" />
              <line x1="124" y1="440" x2="124" y2="452" stroke="#DEC8A8" strokeWidth="1" />
              <line x1="564" y1="440" x2="564" y2="452" stroke="#DEC8A8" strokeWidth="1" />
              <text x="344" y="440" textAnchor="middle" fill="#DEC8A8" fontFamily="Michroma, sans-serif" fontSize="11" letterSpacing="2">
                7200 MM
              </text>
              <text x="144" y="122" fill="#F6F2EA" fontFamily="Michroma, sans-serif" fontSize="12" letterSpacing="2">
                LIVING ZONE
              </text>
              <text x="616" y="122" fill="#6E9BE0" fontFamily="Michroma, sans-serif" fontSize="12" letterSpacing="2">
                DINING &amp; DECK
              </text>
            </svg>
            <span className="absolute top-3 left-3 px-2.5 py-1 bg-walnut text-alabaster font-tech text-[8.5px] uppercase tracking-[0.14em] pointer-events-none">
              CAD
            </span>
          </div>
        </div>
        <div className="bl-compare-divider" style={{ left: `${splitPct}%` }}>
          <div className="bl-compare-handle" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="5 4 2 8 5 12" />
              <polyline points="11 4 14 8 11 12" />
            </svg>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-charcoal/12 text-xs text-stonegray">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-tech text-[9.5px] uppercase tracking-[0.12em] text-walnut font-normal">
            {study.dwgCode}
          </span>
          <span>{study.zoneNote}</span>
        </div>
        <a
          href={`#/projects/${study.projectId}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`#/projects/${study.projectId}`);
          }}
          className="text-[10px] font-semibold uppercase tracking-[0.18em] text-walnut hover:text-charcoal shrink-0"
        >
          Inspect Dossier &#8594;
        </a>
      </div>
    </div>
  );
}
