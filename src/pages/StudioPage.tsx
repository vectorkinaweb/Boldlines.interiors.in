import React from 'react';
import {
  GLOBAL_PEDIGREE,
  STUDIO_APPROACH_POINTS,
  STUDIO_CORE_CAPABILITIES,
  STUDIO_LEADERSHIP,
  STUDIO_SPACE_TYPOLOGIES,
} from '../data/studioData';
import { SocialPlatformIcon } from '../components/BoldLinesLogo';
import { SafeImage } from '../components/SafeImage';

interface StudioPageProps {
  onNavigate: (route: string) => void;
}

function PrismPortrait({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="bl-prism-wrap w-44 h-48 sm:w-48 sm:h-52 mx-auto">
      <div className="bl-prism-mask">
        <SafeImage src={src} alt={alt} className="w-full h-full object-cover object-top" />
      </div>
      <svg viewBox="0 0 100 108" fill="none" className="bl-prism-outline" aria-hidden="true">
        <polygon points="50,2 96,28 96,80 50,106 4,80 4,28" stroke="#101D36" strokeWidth="2.4" fill="none" />
      </svg>
    </div>
  );
}

export function StudioPage({ onNavigate }: StudioPageProps) {
  const { current, founder } = STUDIO_LEADERSHIP;
  const landmarkWorks = Array.isArray(founder.landmarkWorks) ? founder.landmarkWorks : [];

  return (
    <section className="bl-scroll-reveal py-8 sm:py-12 bl-blueprint-grid-subtle">
      <div className="px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto space-y-8 sm:space-y-10">
        <nav
          aria-label="Studio Services and Approach"
          className="flex flex-col items-start gap-2.5 pb-5 border-b border-charcoal/14"
        >
          <a
            href="#/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/services');
            }}
            data-cursor="SERVICES"
            className="group inline-flex items-center gap-3 py-1 font-display-tight text-base sm:text-lg font-semibold uppercase tracking-tight text-charcoal hover:text-walnut transition-colors"
          >
            <span className="w-7 h-7 rounded-full border border-walnut/45 bg-white/80 text-walnut inline-flex items-center justify-center shrink-0">
              &#8594;
            </span>
            <span>
              Services{' '}
              <span className="font-editorial italic font-normal lowercase text-xl sm:text-2xl text-walnut">
                &amp; scope
              </span>
            </span>
          </a>
          <a
            href="#/approach"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/approach');
            }}
            data-cursor="APPROACH"
            className="group inline-flex items-center gap-3 py-1 font-display-tight text-base sm:text-lg font-semibold uppercase tracking-tight text-charcoal hover:text-walnut transition-colors"
          >
            <span className="w-7 h-7 rounded-full border border-walnut/45 bg-white/80 text-walnut inline-flex items-center justify-center shrink-0">
              &#8594;
            </span>
            <span>
              Approach{' '}
              <span className="font-editorial italic font-normal lowercase text-xl sm:text-2xl text-walnut">
                &amp; process
              </span>
            </span>
          </a>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-charcoal/14 pb-10">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-[10px] uppercase tracking-[0.24em] text-walnut font-semibold">
              02 · Studio Profile, Heritage &amp; Leadership
            </div>
            <h1 className="font-display-tight text-3xl sm:text-5xl lg:text-6xl font-semibold uppercase leading-[0.98] tracking-[-0.03em]">
              Spaces Shaped{' '}
              <span className="font-editorial italic font-normal lowercase text-4xl sm:text-6xl text-walnut">
                by
              </span>{' '}
              Intention.
            </h1>
          </div>
          <p className="lg:col-span-5 text-xs sm:text-sm text-stonegray leading-relaxed">
            BOLD LINES unites 35+ years of architectural rigor—rooted in training under Joseph
            Allen Stein and landmark township delivery—with contemporary interior design and
            turnkey execution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 overflow-hidden bg-marble aspect-[16/10]">
            <SafeImage
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
              alt="BOLD LINES studio spatial aesthetic"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <div className="text-[10px] uppercase tracking-[0.22em] text-walnut font-semibold">
              Six-Point Studio Approach
            </div>
            <ul className="divide-y divide-charcoal/12 border-y border-charcoal/12">
              {STUDIO_APPROACH_POINTS.map((pt, idx) => (
                <li
                  key={pt}
                  className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm text-charcoal"
                >
                  <span>{pt}</span>
                  <span className="font-tech text-[9.5px] text-walnut">0{idx + 1}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-charcoal/15 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 p-5 sm:p-6 bg-white border border-charcoal/14 rounded-xl space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-charcoal/10 pb-2.5">
                <span className="text-[10px] uppercase tracking-[0.22em] text-walnut font-semibold">
                  Core Studio Capabilities
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stonegray">
                  10 Disciplines
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-charcoal">
                {STUDIO_CORE_CAPABILITIES.map((cap, cIdx) => (
                  <li key={cap} className="flex items-center gap-2.5">
                    <span className="font-tech text-[9.5px] text-walnut">
                      {String(cIdx + 1).padStart(2, '0')}
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 p-5 sm:p-6 bg-white border border-charcoal/14 rounded-xl space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-charcoal/10 pb-2.5">
                <span className="text-[10px] uppercase tracking-[0.22em] text-walnut font-semibold">
                  Space Typologies
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stonegray">
                  08 Categories
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-xs sm:text-sm text-charcoal">
                {STUDIO_SPACE_TYPOLOGIES.map((typ) => (
                  <li key={typ} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-walnut shrink-0" aria-hidden="true" />
                    <span>{typ}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="p-4 bg-marble/70 border-l-2 border-walnut text-xs text-charcoal/90 leading-relaxed">
            <strong className="uppercase tracking-[0.16em] text-[10px] text-walnut mr-2">
              Turnkey Scope Note:
            </strong>
            Turnkey services may include both design and execution support or complete project
            execution, depending on the specific requirements and scope of each project.
          </div>
        </div>

        <div className="pt-8 border-t border-charcoal/15 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-[0.24em] text-walnut font-medium">
                Architectural Pedigree &amp; Collaborations
              </div>
              <h2 className="font-display-tight text-2xl sm:text-3xl font-semibold uppercase tracking-tight">
                35+ Years of Institutional &amp;{' '}
                <span className="font-editorial italic font-normal lowercase text-3xl sm:text-4xl text-walnut">
                  international
                </span>{' '}
                Practice
              </h2>
            </div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-stonegray">
              1988 — Present · Architecture &amp; Interiors
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-marble/55 border border-charcoal/14 space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
                01 · Training &amp; Academic Roots
              </div>
              <div className="flex flex-wrap gap-1.5">
                {GLOBAL_PEDIGREE.mentorshipAndEducation.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 bg-alabaster border border-charcoal/15 text-[11px] text-charcoal"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-5 bg-marble/55 border border-charcoal/14 space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
                02 · International &amp; National Architects
              </div>
              <div className="flex flex-wrap gap-1.5">
                {GLOBAL_PEDIGREE.internationalCollaborations.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 bg-alabaster border border-charcoal/15 text-[11px] text-charcoal"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-5 bg-marble/55 border border-charcoal/14 space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
                03 · Developers &amp; Design Studios
              </div>
              <div className="flex flex-wrap gap-1.5">
                {GLOBAL_PEDIGREE.developersAndStudios.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 bg-alabaster border border-charcoal/15 text-[11px] text-charcoal"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            <article className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start bg-white p-5 rounded-2xl border border-charcoal/12">
              <div className="sm:col-span-5 flex justify-center">
                <PrismPortrait src={current.portraitUrl} alt={current.portraitAlt} />
              </div>
              <div className="sm:col-span-7 space-y-2.5">
                <div className="text-[10px] uppercase tracking-[0.22em] text-walnut font-semibold">
                  {current.roleTag}
                </div>
                <h3 className="font-display-tight text-2xl sm:text-3xl font-semibold uppercase tracking-tight">
                  {current.name}
                </h3>
                <div className="text-xs uppercase tracking-[0.16em] text-stonegray">
                  {current.designation}
                </div>
                <div className="text-[11px] font-medium text-charcoal">{current.education}</div>
                <p className="text-xs sm:text-sm text-stonegray leading-relaxed pt-1">
                  {current.bio}
                </p>
                <div className="pt-2">
                  <a
                    href="https://www.linkedin.com/in/divyamaherchandani/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-target inline-flex items-center gap-2 px-3.5 py-2 border border-charcoal/25 text-[10px] uppercase tracking-[0.18em] text-charcoal hover:border-walnut hover:text-walnut transition-colors"
                  >
                    <SocialPlatformIcon platform="linkedin" size={14} />
                    <span>Connect with Divya on LinkedIn &#8599;</span>
                  </a>
                </div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-stonegray/80 pt-1">
                  {current.placeholderNotice}
                </div>
              </div>
            </article>

            <article className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start bg-white p-5 rounded-2xl border border-charcoal/12">
              <div className="sm:col-span-5 flex justify-center">
                <PrismPortrait src={founder.portraitUrl} alt={founder.portraitAlt} />
              </div>
              <div className="sm:col-span-7 space-y-2.5">
                <div className="text-[10px] uppercase tracking-[0.22em] text-walnut font-semibold">
                  {founder.roleTag}
                </div>
                <h3 className="font-display-tight text-2xl sm:text-3xl font-semibold uppercase tracking-tight">
                  {founder.name}
                </h3>
                <div className="text-xs uppercase tracking-[0.16em] text-stonegray">
                  {founder.designation}
                </div>
                <div className="text-[11px] font-medium text-charcoal">{founder.education}</div>
                <p className="text-xs sm:text-sm text-stonegray leading-relaxed pt-1">
                  {founder.bio}
                </p>
                <div className="text-[10px] uppercase tracking-[0.16em] text-stonegray/80 pt-1">
                  {founder.placeholderNotice}
                </div>
              </div>
            </article>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {landmarkWorks.map((work, wIdx) => (
              <article
                key={work.id}
                className="group border border-charcoal/15 bg-marble/40 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="overflow-hidden bg-marble aspect-[16/9] relative">
                    <SafeImage
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-ink/82 text-alabaster text-[10px] uppercase tracking-[0.18em]">
                      <span className="font-tech">0{wIdx + 1}</span> · {work.role} ({work.developer})
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-walnut font-medium">
                      {work.typology} · Architects: {work.architects}
                    </div>
                    <h4 className="font-display-tight text-lg sm:text-xl font-semibold uppercase tracking-tight text-charcoal">
                      {work.title}
                    </h4>
                    <p className="text-xs text-stonegray leading-relaxed">{work.summary}</p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-2 border-t border-charcoal/10 flex items-center justify-between text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-stonegray">Illustrative Concept Visual</span>
                  <a
                    href={`#/projects/${work.linkProjectId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#/projects/${work.linkProjectId}`);
                    }}
                    className="text-walnut hover:text-charcoal font-medium"
                  >
                    Explore Related Study &#8594;
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
