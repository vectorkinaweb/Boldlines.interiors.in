import React, { useState } from 'react';
import { TURNKEY_STEPS, TurnkeyStep } from '../data/studioData';

function HexNodeSvg({
  isSelected,
  isPassed,
  size = 34,
}: {
  isSelected: boolean;
  isPassed: boolean;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-300 ${
        isSelected ? 'scale-115' : 'group-hover:scale-105'
      }`}
    >
      <polygon
        points="18,2 32,10 32,26 18,34 4,26 4,10"
        fill={isSelected ? '#DEC8A8' : '#172847'}
        stroke={isSelected || isPassed ? '#DEC8A8' : 'rgba(255,255,255,0.45)'}
        strokeWidth="2"
      />
      <polygon
        points="18,12 23,15 23,21 18,24 13,21 13,15"
        fill={isSelected ? '#0A1324' : isPassed ? '#DEC8A8' : 'transparent'}
      />
    </svg>
  );
}

export function TurnkeyRoadmap({
  defaultOpenStep = null,
}: {
  defaultOpenStep?: string | null;
}) {
  const [activeStep, setActiveStep] = useState<string | null>(defaultOpenStep);

  const activeIdx = activeStep ? TURNKEY_STEPS.findIndex((s) => s.step === activeStep) : -1;
  const activeStage = activeIdx >= 0 ? TURNKEY_STEPS[activeIdx] : null;
  const progressPercent =
    activeIdx > 0 && TURNKEY_STEPS.length > 1
      ? Math.round((activeIdx / (TURNKEY_STEPS.length - 1)) * 100)
      : 0;

  const toggle = (step: string) => {
    setActiveStep((prev) => (prev === step ? null : step));
  };

  const renderCallout = (stageObj: TurnkeyStep, showTopStem: boolean) => (
    <div className="w-full space-y-0">
      {showTopStem && <div className="hidden lg:block w-px h-4 bg-brass/65 mx-auto" />}
      <div className="bl-panel-morph relative bg-ink/95 border border-brass/40 rounded-lg p-5 sm:p-6 shadow-[0_14px_34px_rgba(0,0,0,0.35)]">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex items-center gap-2 text-[9.5px] font-tech uppercase tracking-[0.14em] text-warmsand">
              <span>Stage {stageObj.step}</span>
              <span>·</span>
              <span className="font-sans font-semibold">{stageObj.title}</span>
            </div>
            <p className="text-alabaster leading-relaxed text-sm sm:text-[15px]">{stageObj.desc}</p>
            <div className="pt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs sm:text-[13px]">
              <span className="font-mono uppercase tracking-[0.16em] text-[10px] text-brass font-semibold">
                Deliverable:
              </span>
              <span className="text-warmsand font-medium">{stageObj.clientDeliverable}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveStep(null)}
            aria-label="Close stage details"
            className="hidden lg:inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-brass hover:text-alabaster transition-colors cursor-pointer py-1 font-semibold shrink-0"
          >
            <span>Close &#10005;</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Desktop Horizontal Hexagon Roadmap */}
      <div className="hidden lg:block space-y-4">
        <div className="w-full flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#C5D2E6]">
          <span>Click any hexagon stage to open details below · Click again to close</span>
          <span className="font-tech text-[10px] text-warmsand">
            0{TURNKEY_STEPS.length} Execution Stages
          </span>
        </div>
        <div className="relative pt-2 pb-1" role="tablist" aria-label="Turnkey execution hexagon line roadmap">
          <div
            className="bl-roadmap-line-draw absolute left-[8.33%] right-[8.33%] top-[46px] h-[1.5px] bg-white/25 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute left-[8.33%] top-[46px] h-[2px] bg-warmsand transition-all duration-500 pointer-events-none"
            style={{ width: activeIdx >= 0 ? `${Math.round(progressPercent * 0.8334)}%` : '0%' }}
            aria-hidden="true"
          />
          <div className="relative z-10 grid grid-cols-6">
            {TURNKEY_STEPS.map((st, idx) => {
              const isSelected = activeIdx >= 0 && idx === activeIdx;
              const isPassed = activeIdx >= 0 && idx < activeIdx;
              return (
                <button
                  key={st.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => toggle(st.step)}
                  style={{ '--bl-stagger-delay': `${140 + idx * 85}ms` } as React.CSSProperties}
                  className="bl-stagger-item group w-full flex flex-col items-center text-center focus:outline-none cursor-pointer px-2 py-1"
                >
                  <span
                    className={`font-tech text-[11px] tracking-[0.14em] mb-2 ${
                      isSelected
                        ? 'text-warmsand'
                        : isPassed
                        ? 'text-alabaster'
                        : 'text-[#C5D2E6] group-hover:text-warmsand'
                    }`}
                  >
                    {st.step}
                  </span>
                  <span className="relative inline-flex items-center justify-center">
                    <HexNodeSvg isSelected={isSelected} isPassed={isPassed} size={34} />
                  </span>
                  <span className="font-display-tight text-xs font-semibold uppercase tracking-tight mt-2.5 text-alabaster">
                    {st.title}
                  </span>
                  <span
                    className={`mt-1.5 text-[10px] font-mono uppercase tracking-[0.16em] ${
                      isSelected
                        ? 'text-alabaster font-semibold underline underline-offset-4 decoration-warmsand'
                        : 'text-warmsand font-medium group-hover:text-alabaster'
                    }`}
                  >
                    {isSelected ? 'Close ✕' : 'Inspect +'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        {activeStage && renderCallout(activeStage, true)}
      </div>

      {/* Mobile Vertical Hexagon Roadmap */}
      <div className="lg:hidden relative pl-8 space-y-2.5" role="tablist" aria-label="Turnkey execution vertical hexagon roadmap">
        <div className="absolute left-[14px] top-4 bottom-4 w-[1.5px] bg-white/25 pointer-events-none" aria-hidden="true" />
        {TURNKEY_STEPS.map((st, idx) => {
          const isSelected = activeIdx >= 0 && idx === activeIdx;
          const isPassed = activeIdx >= 0 && idx < activeIdx;
          return (
            <div key={st.step} className="relative">
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => toggle(st.step)}
                className="touch-target group w-full flex items-center justify-between gap-3 py-2 text-left cursor-pointer focus:outline-none"
              >
                <span className="absolute -left-[31px] inline-flex items-center justify-center" aria-hidden="true">
                  <HexNodeSvg isSelected={isSelected} isPassed={isPassed} size={26} />
                </span>
                <div className="flex items-baseline gap-2.5">
                  <span className={`font-tech text-[11px] tracking-[0.14em] ${isSelected ? 'text-warmsand' : 'text-[#C5D2E6]'}`}>
                    {st.step}
                  </span>
                  <span className="font-display-tight text-base font-semibold uppercase tracking-tight text-alabaster">
                    {st.title}
                  </span>
                </div>
                <span className={`text-[10px] font-mono uppercase tracking-[0.16em] shrink-0 ${isSelected ? 'text-alabaster font-semibold underline underline-offset-4 decoration-warmsand' : 'text-warmsand font-medium'}`}>
                  {isSelected ? 'Close ✕' : 'Inspect +'}
                </span>
              </button>
              {isSelected && <div className="mt-2 mb-3">{renderCallout(st, false)}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
