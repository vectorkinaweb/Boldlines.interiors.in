import React, { useState } from 'react';
import {
  FOUNDATIONAL_PRINCIPLES,
  GFC_BLUEPRINT_STUDIES,
  MATERIAL_SHOWCASE,
} from '../data/studioData';
import { MaterialLookupPanel } from '../components/MaterialLookup';
import { SafeImage } from '../components/SafeImage';

interface ApproachPageProps {
  onNavigate: (route: string) => void;
}

export function ApproachPage({ onNavigate }: ApproachPageProps) {
  const [selectedMat, setSelectedMat] = useState<string | null>(null);

  return (
    <section className="bl-scroll-reveal py-14 sm:py-20 bl-blueprint-grid-subtle">
      <div className="px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-charcoal/14 pb-8">
          <div className="lg:col-span-7 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-[10px] uppercase tracking-[0.24em] text-walnut font-semibold">
                05 · Methodology &amp; Materiality
              </div>
              <a
                href="#/studio"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/studio');
                }}
                className="text-[10px] uppercase tracking-[0.2em] text-stonegray hover:text-walnut transition-colors"
              >
                &#8592; Back to Studio
              </a>
            </div>
            <h1 className="font-display-tight text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em]">
              Good design is felt{' '}
              <span className="font-editorial italic font-normal lowercase text-4xl sm:text-6xl text-walnut">
                before it is
              </span>{' '}
              explained.
            </h1>
          </div>
          <p className="lg:col-span-5 text-xs sm:text-sm text-stonegray leading-relaxed">
            Our methodology unites four foundational principles, tactile material curation, and a
            six-stage turnkey delivery sequence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FOUNDATIONAL_PRINCIPLES.map((pr) => (
            <article key={pr.num} className="border-t border-charcoal/25 pt-5 space-y-2">
              <span className="font-tech text-xs text-walnut">{pr.num}</span>
              <h2 className="font-display-tight text-lg font-semibold uppercase tracking-tight">
                {pr.title}
              </h2>
              <p className="text-xs sm:text-sm text-stonegray leading-relaxed">{pr.desc}</p>
            </article>
          ))}
        </div>

        <div className="pt-6 border-t border-charcoal/14 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MATERIAL_SHOWCASE.map((mat) => (
              <article
                key={mat.id}
                role="button"
                tabIndex={0}
                onClick={() =>
                  setSelectedMat((prev) => (prev === mat.name ? null : mat.name))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedMat((prev) => (prev === mat.name ? null : mat.name));
                  }
                }}
                className="group cursor-pointer space-y-3 pb-4 border-b border-charcoal/14 hover:border-walnut transition-colors"
              >
                <div className="overflow-hidden bg-marble aspect-[4/3]">
                  <SafeImage
                    src={mat.img}
                    alt={mat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-walnut">
                    {mat.origin}
                  </div>
                  <h3 className="font-display-tight text-lg font-semibold uppercase">
                    {mat.name}
                  </h3>
                  <p className="text-xs text-stonegray leading-relaxed">{mat.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <MaterialLookupPanel
            activeMaterial={selectedMat}
            onClear={() => setSelectedMat(null)}
            onNavigate={onNavigate}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GFC_BLUEPRINT_STUDIES.map((dwg) => (
            <article
              key={dwg.code}
              className="border border-charcoal/15 bg-marble/40 overflow-hidden flex flex-col justify-between"
            >
              <div className="overflow-hidden bg-marble aspect-[16/10] relative">
                <SafeImage
                  src={dwg.image}
                  alt={dwg.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-ink/85 text-brass font-tech text-[9px] tracking-[0.14em]">
                  {dwg.code}
                </span>
              </div>
              <div className="p-5 space-y-2 flex-1">
                <div className="text-[10px] uppercase tracking-[0.16em] text-walnut">
                  {dwg.reference}
                </div>
                <h3 className="font-display-tight text-lg font-semibold uppercase tracking-tight text-charcoal">
                  {dwg.title}
                </h3>
                <p className="text-xs text-stonegray leading-relaxed">{dwg.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
