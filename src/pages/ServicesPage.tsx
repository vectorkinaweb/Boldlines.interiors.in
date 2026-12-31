import React from 'react';
import { SERVICES } from '../data/studioData';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (route: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <section className="bl-scroll-reveal py-14 sm:py-20 bl-blueprint-grid-subtle">
      <div className="px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-charcoal/14 pb-8">
          <div className="lg:col-span-7 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-[10px] uppercase tracking-[0.24em] text-walnut font-semibold">
                04 · Practice Disciplines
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
              From first line{' '}
              <span className="font-editorial italic font-normal lowercase text-4xl sm:text-6xl text-walnut">
                to final
              </span>{' '}
              detail.
            </h1>
          </div>
          <p className="lg:col-span-5 text-xs sm:text-sm text-stonegray leading-relaxed">
            Five integrated architectural and interior disciplines designed to carry projects
            seamlessly from initial spatial concept to turnkey completion.
          </p>
        </div>

        <div className="divide-y divide-charcoal/14 border-b border-charcoal/14">
          {SERVICES.map((srv, idx) => (
            <article key={srv.num} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                } overflow-hidden rounded-xl bg-marble aspect-[16/10]`}
              >
                <SafeImage
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className={`lg:col-span-7 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                } space-y-3`}
              >
                <div className="font-tech text-xs text-walnut tracking-[0.2em]">{srv.num}</div>
                <h2 className="font-display-tight text-2xl sm:text-3xl font-semibold uppercase tracking-tight">
                  {srv.title}
                </h2>
                <p className="text-sm text-charcoal/90 leading-relaxed">{srv.summary}</p>
                <p className="text-xs sm:text-sm text-stonegray leading-relaxed">{srv.details}</p>
                <div className="pt-2 flex flex-wrap gap-2">
                  {srv.deliverables.map((del) => (
                    <span
                      key={del}
                      className="px-3 py-1 bg-white border border-charcoal/16 text-[10px] uppercase tracking-[0.16em] text-charcoal/85"
                    >
                      {del}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
