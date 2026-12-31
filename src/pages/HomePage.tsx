import React, { useEffect, useRef, useState } from 'react';
import {
  HOME_CRAFT_STUDIES,
  HOME_SELECTED_STUDIES,
  PROJECTS,
  prefersReducedMotion,
  sanitizeSafeUrl,
} from '../data/studioData';
import { BoldPatternStrip, ProjectSocialLinks } from '../components/BoldLinesLogo';
import { SafeImage } from '../components/SafeImage';
import { BlueprintRealitySlider } from '../components/BlueprintRealitySlider';
import { TurnkeyRoadmap } from '../components/TurnkeyRoadmap';
import { MaterialSwatchesCompact } from '../components/MaterialLookup';

interface HomePageProps {
  onNavigate: (route: string) => void;
  onOpenProjectModal: (projectId: string) => void;
}

function useDragScroll(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('button, a')) return;
      isDown = true;
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      el.classList.add('is-dragging');
    };
    const onUp = () => {
      isDown = false;
      el.classList.remove('is-dragging');
    };
    const onMove = (e: PointerEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 1.3;
      el.scrollLeft = scrollLeft - walk;
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('pointermove', onMove);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointermove', onMove);
    };
  }, [ref]);
}

export function HomePage({ onNavigate, onOpenProjectModal }: HomePageProps) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [inlineProjectId, setInlineProjectId] = useState(PROJECTS[0].id);
  const [materialMood, setMaterialMood] = useState<'daylight' | 'evening'>('daylight');
  const [expandedCraftId, setExpandedCraftId] = useState<string | null>(null);
  const portfolioTrackRef = useRef<HTMLDivElement>(null);
  const craftTrackRef = useRef<HTMLDivElement>(null);
  const heroSwipeRef = useRef<number | null>(null);

  useDragScroll(portfolioTrackRef);
  useDragScroll(craftTrackRef);

  const heroProject = PROJECTS[heroIdx] || PROJECTS[0];
  const heroVideoUrl = sanitizeSafeUrl(heroProject.heroVideo);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const delayMs = heroVideoUrl ? 7000 : 3200;
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        setHeroIdx((prev) => (prev + 1) % PROJECTS.length);
      }
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [heroIdx, heroVideoUrl]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      window.requestAnimationFrame(() => {
        const currentY = Math.max(0, window.scrollY || 0);
        const heroMedia = document.getElementById('hero-parallax-media');
        if (heroMedia && !prefersReducedMotion() && currentY < 850) {
          heroMedia.style.transform = `translate3d(0, ${Math.round(currentY * 0.12)}px, 0)`;
        }
        ticking = false;
      });
      ticking = true;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectedInlineProject =
    PROJECTS.find((p) => p.id === inlineProjectId) || PROJECTS[0];
  const isEvening = materialMood === 'evening';

  return (
    <>
      {/* Hero Visual Showcase */}
      <section
        id="home-hero-section"
        data-hud-axis="AXIS A · SHOWCASE"
        data-hud-el="EL +0.00m"
        aria-label="BOLD LINES Visual Showcase"
        onTouchStart={(e) => {
          heroSwipeRef.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (heroSwipeRef.current === null) return;
          const dx = e.changedTouches[0].clientX - heroSwipeRef.current;
          heroSwipeRef.current = null;
          if (Math.abs(dx) > 48) {
            setHeroIdx((prev) =>
              dx < 0 ? (prev + 1) % PROJECTS.length : (prev - 1 + PROJECTS.length) % PROJECTS.length
            );
          }
        }}
        className="relative h-[78vh] sm:h-[84vh] lg:h-[88vh] flex flex-col justify-between bg-ink text-alabaster overflow-hidden select-none touch-pan-y"
      >
        <div
          id="hero-parallax-media"
          role="button"
          tabIndex={0}
          data-cursor="OPEN PROJECT"
          aria-label={`Open project ${heroProject.title}`}
          onClick={() => onOpenProjectModal(heroProject.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenProjectModal(heroProject.id);
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              setHeroIdx((prev) => (prev + 1) % PROJECTS.length);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              setHeroIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
            }
          }}
          className="bl-hero-curtain-enter absolute inset-0 cursor-pointer will-change-transform focus:outline-none group"
        >
          <SafeImage
            key={heroProject.id}
            src={heroProject.images[0]}
            alt={`${heroProject.title} — ${heroProject.category}`}
            loading="eager"
            draggable={false}
            className={`w-full h-full object-cover object-center ${
              heroVideoUrl ? 'opacity-20' : 'opacity-95'
            } transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.015] hero-initial-nudge`}
          />
          {heroVideoUrl && (
            <video
              key={heroVideoUrl}
              src={heroVideoUrl}
              poster={heroProject.images[0]}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 opacity-95"
            />
          )}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/75 via-ink/30 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent" />
        </div>

        <div className="pointer-events-none relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-3 sm:pt-4 flex items-center justify-between gap-3">
          <div
            className="bl-hero-stagger text-[10px] font-medium uppercase tracking-[0.2em] text-alabaster/90 truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]"
            style={{ '--bl-delay': '140ms' } as React.CSSProperties}
          >
            Architecture · Interior Design · Turnkey Execution
          </div>
        </div>

        <div className="pointer-events-none relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-5 sm:pb-7 flex items-end justify-between gap-4">
          <div className="pointer-events-auto min-w-0 space-y-1.5">
            <div
              className="bl-hero-stagger flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-warmsand drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]"
              style={{ '--bl-delay': '240ms' } as React.CSSProperties}
            >
              <span>{heroProject.category}</span>
            </div>
            <div
              className="bl-hero-stagger flex flex-wrap items-baseline gap-x-4 gap-y-1"
              style={{ '--bl-delay': '340ms' } as React.CSSProperties}
            >
              <h1 className="font-display-tight text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold uppercase leading-none tracking-[-0.025em] text-alabaster drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                {heroProject.title}
              </h1>
              <a
                href={`#/projects/${heroProject.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`#/projects/${heroProject.id}`);
                }}
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-warmsand hover:text-alabaster transition-colors py-1"
              >
                Open &#8594;
              </a>
            </div>
          </div>

          <div
            className="bl-hero-stagger pointer-events-auto flex items-center gap-1.5 pb-1.5 shrink-0"
            style={{ '--bl-delay': '440ms' } as React.CSSProperties}
            role="tablist"
            aria-label="Select slide"
          >
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={idx === heroIdx}
                aria-label={p.title}
                onClick={() => setHeroIdx(idx)}
                className={`h-1 transition-all duration-300 cursor-pointer ${
                  idx === heroIdx ? 'w-7 bg-brass' : 'w-2.5 bg-white/35 hover:bg-white/65'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bold Pattern & Marquee Ticker */}
      <div className="bl-scroll-reveal">
        <BoldPatternStrip heightClass="h-2.5" />
        <div className="marquee-wrap border-y border-charcoal/15 bg-white text-charcoal py-3.5 overflow-hidden select-none shadow-[0_2px_10px_rgba(16,29,54,0.03)]">
          <div className="marquee-track flex items-center gap-8 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.24em]">
            <span>Bold Ideas</span>
            <span className="text-walnut">/</span>
            <span>Stronger Spaces</span>
            <span className="text-walnut">/</span>
            <span>Timeless Design</span>
            <span className="text-walnut">/</span>
            <span>Complete Execution</span>
            <span className="text-walnut">/</span>
            <span>Spaces Shaped By Intention</span>
            <span className="text-walnut">/</span>
            <span>Bold Ideas</span>
            <span className="text-walnut">/</span>
            <span>Stronger Spaces</span>
            <span className="text-walnut">/</span>
            <span>Timeless Design</span>
            <span className="text-walnut">/</span>
            <span>Complete Execution</span>
            <span className="text-walnut">/</span>
            <span>Spaces Shaped By Intention</span>
            <span className="text-walnut">/</span>
          </div>
        </div>
      </div>

      {/* Section 01: Selected Portfolio Studies */}
      <section
        data-hud-axis="AXIS B · PORTFOLIO"
        data-hud-el="EL +3.60m"
        className="bl-scroll-reveal py-14 sm:py-20 bl-blueprint-grid-subtle"
      >
        <div className="px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto">
          <div className="bl-axis-draw bl-dimension-line mb-6" aria-hidden="true">
            <span className="bl-dimension-tag">4800 · ARCHITECTURAL AXIS</span>
          </div>
          <div
            className="bl-stagger-item pb-6 border-b border-charcoal/14 mb-7"
            style={{ '--bl-stagger-delay': '90ms' } as React.CSSProperties}
          >
            <div className="space-y-1.5">
              <div className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-walnut font-semibold">
                01 · Selected Portfolio Studies
              </div>
              <h2 className="font-display-tight text-3xl sm:text-[2.75rem] font-semibold uppercase tracking-[-0.025em]">
                Architectural &amp; Interior{' '}
                <span className="font-editorial italic font-normal lowercase text-4xl sm:text-[3.5rem] text-walnut">
                  works
                </span>
              </h2>
            </div>
          </div>

          <div
            ref={portfolioTrackRef}
            className="bl-horizontal-track"
            role="region"
            aria-label="Selected architectural works horizontal track"
          >
            {HOME_SELECTED_STUDIES.map((study, idx) => {
              const fg = study.filterGroup.toLowerCase();
              const shotType = fg.includes('arch')
                ? { label: 'ARCHITECTURE', cls: 'bl-shot-badge-arch' }
                : fg.includes('turnkey')
                ? { label: 'TURNKEY', cls: 'bl-shot-badge-turnkey' }
                : { label: 'INTERIOR', cls: 'bl-shot-badge-int' };
              return (
                <article
                  key={study.id}
                  style={{ '--bl-stagger-delay': `${140 + idx * 85}ms` } as React.CSSProperties}
                  className="bl-stagger-item bl-track-slide flex flex-col justify-between bg-white border border-charcoal/12 rounded-xl p-3.5 shadow-[0_6px_20px_rgba(19,34,63,0.04)]"
                >
                  <div>
                    <button
                      type="button"
                      data-cursor="OPEN STUDY"
                      onClick={() => onOpenProjectModal(study.modalProjectId)}
                      className="arch-photo-trigger w-full text-left block cursor-pointer focus:outline-none"
                    >
                      <div className="arch-photo-wrap overflow-hidden rounded-lg bg-marble aspect-[16/10] relative">
                        <SafeImage
                          src={study.image}
                          alt={`${study.title} — ${study.filterGroup}`}
                          draggable={false}
                          className="w-full h-full object-cover"
                        />
                        <span className={`bl-shot-badge ${shotType.cls} absolute top-3 left-3`}>
                          {shotType.label}
                        </span>
                        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-ink/82 text-alabaster font-tech text-[8.5px] tracking-[0.14em]">
                          {study.number}
                        </span>
                      </div>
                    </button>
                    <div className="pt-3.5 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display-tight text-xl sm:text-2xl font-semibold uppercase tracking-tight text-charcoal">
                          {study.title}
                        </h3>
                        <span className="text-[11px] uppercase tracking-[0.16em] text-walnut shrink-0 font-medium">
                          {study.duration}
                        </span>
                      </div>
                      <p className="text-sm text-stonegray leading-relaxed line-clamp-2">
                        {study.shortDesc}
                      </p>
                    </div>
                  </div>
                  <div className="pt-3 mt-3 border-t border-charcoal/12 flex flex-wrap items-center justify-between gap-2">
                    <ProjectSocialLinks socialLinks={study.socialLinks} compact />
                    <a
                      href={`#/projects/${study.modalProjectId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#/projects/${study.modalProjectId}`);
                      }}
                      className="text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal hover:text-walnut transition-colors py-1"
                    >
                      Full Page &#8594;
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div
            className="bl-stagger-item mt-12 pt-10 border-t border-charcoal/14"
            style={{ '--bl-stagger-delay': '220ms' } as React.CSSProperties}
          >
            <BlueprintRealitySlider onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* Section: Material & Detail Craftsmanship */}
      <section
        id="home-materiality-section"
        data-hud-axis="AXIS C · MATERIALITY"
        data-hud-el="EL +7.20m"
        className={`bl-scroll-reveal py-14 sm:py-20 bg-[#F4EFE6] border-y border-charcoal/12 ${
          isEvening ? 'is-evening-mood' : ''
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div
            className="bl-stagger-item pb-6 border-b border-charcoal/14 bl-mood-border mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4"
            style={{ '--bl-stagger-delay': '60ms' } as React.CSSProperties}
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-walnut bl-mood-accent font-semibold">
                <span className="bl-shot-badge bl-shot-badge-int">INTERIOR</span>
                <span>
                  {isEvening
                    ? '2700K Warm Architectural Cove · Evening Illumination'
                    : 'Warm Natural Light · Material & Detail Craftsmanship'}
                </span>
              </div>
              <h2 className="bl-mood-heading font-display-tight text-3xl sm:text-[2.75rem] font-semibold uppercase tracking-[-0.025em]">
                Material &amp; Detail{' '}
                <span className="font-editorial italic font-normal lowercase text-4xl sm:text-[3.5rem] text-walnut bl-mood-accent">
                  craftsmanship
                </span>
              </h2>
            </div>
            <div
              className="inline-flex items-center p-1 border border-charcoal/20 bl-mood-border bg-white/80 rounded-lg self-start md:self-end"
              role="group"
              aria-label="Switch architectural lighting mood"
            >
              <button
                type="button"
                aria-pressed={!isEvening}
                onClick={() => setMaterialMood('daylight')}
                className={`px-3 py-1.5 rounded-md text-[10px] font-display-tight font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  !isEvening ? 'bg-[#101D36] text-alabaster' : 'text-charcoal hover:text-walnut'
                }`}
              >
                &#9728; Natural Daylight
              </button>
              <button
                type="button"
                aria-pressed={isEvening}
                onClick={() => setMaterialMood('evening')}
                className={`px-3 py-1.5 rounded-md text-[10px] font-display-tight font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  isEvening ? 'bg-[#1E488F] text-warmsand' : 'text-charcoal hover:text-walnut'
                }`}
              >
                &#9790; 2700K Evening Cove
              </button>
            </div>
          </div>

          <div
            ref={craftTrackRef}
            className="bl-horizontal-track"
            role="region"
            aria-label="A closer look at our creative work horizontal study"
          >
            {HOME_CRAFT_STUDIES.map((craft, idx) => {
              const isExpanded = expandedCraftId === craft.id;
              return (
                <article
                  key={craft.id}
                  style={{ '--bl-stagger-delay': `${120 + idx * 85}ms` } as React.CSSProperties}
                  className="bl-stagger-item bl-track-slide flex flex-col"
                >
                  <button
                    type="button"
                    data-cursor="INSPECT"
                    onClick={() => onOpenProjectModal(craft.modalProjectId)}
                    aria-label={`Inspect material and detail study for ${craft.title}`}
                    className="arch-photo-trigger w-full text-left block cursor-pointer focus:outline-none"
                  >
                    <div className="arch-photo-wrap overflow-hidden bg-alabaster aspect-[4/3] relative">
                      <SafeImage
                        src={craft.image}
                        alt={`${craft.title} — material and detail view`}
                        draggable={false}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 bg-ink/82 text-alabaster text-[9px] uppercase tracking-[0.18em]">
                        {craft.materialTag}
                      </span>
                    </div>
                  </button>
                  <div className="pt-3 pb-2.5 border-b border-charcoal/14 bl-mood-border flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-walnut bl-mood-accent">
                        <span>{craft.number}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{craft.category}</span>
                      </div>
                      <h3 className="bl-mood-title font-display-tight text-lg sm:text-xl font-semibold uppercase tracking-tight text-charcoal truncate">
                        {craft.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedCraftId((prev) => (prev === craft.id ? null : craft.id))
                      }
                      aria-label={`Toggle brief summary for ${craft.title}`}
                      className="bl-chevron-btn bl-mood-border bl-mood-title touch-target w-9 h-9 inline-flex items-center justify-center border border-charcoal/15 text-charcoal hover:border-walnut hover:text-walnut transition-colors cursor-pointer shrink-0"
                    >
                      <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="bl-chevron">
                        <path d="M2.5 5L7 9.5L11.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  <div className={`bl-detail-panel ${isExpanded ? 'is-open' : ''}`}>
                    <div className="bl-detail-inner">
                      <div className="pt-3 space-y-2.5">
                        <p className="bl-mood-muted text-sm text-stonegray leading-relaxed">
                          {craft.summary}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <ProjectSocialLinks socialLinks={craft.socialLinks} compact />
                          <a
                            href={`#/projects/${craft.modalProjectId}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`#/projects/${craft.modalProjectId}`);
                            }}
                            className="bl-mood-accent text-[11px] uppercase tracking-[0.18em] text-walnut hover:text-charcoal"
                          >
                            Full Dossier &#8594;
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 02: Studio Philosophy & Spatial Snapshot */}
      <section
        data-hud-axis="AXIS D · PHILOSOPHY"
        data-hud-el="EL +10.80m"
        className="bl-scroll-reveal py-14 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div
            className="bl-stagger-item lg:col-span-5 space-y-4"
            style={{ '--bl-stagger-delay': '70ms' } as React.CSSProperties}
          >
            <div className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-walnut font-medium">
              02 · Studio Philosophy
            </div>
            <h2 className="font-display-tight text-3xl sm:text-[2.75rem] font-semibold uppercase leading-[1.04] tracking-[-0.025em]">
              Design is not decoration.
              <br />
              <span className="font-editorial italic font-normal lowercase text-4xl sm:text-[3.5rem] text-walnut">
                It is a way of
              </span>{' '}
              thinking.
            </h2>
            <p className="text-sm sm:text-base text-stonegray leading-relaxed">
              BOLD LINES aligns architectural clarity, tactile material curation, and accountable
              on-site turnkey execution under one cohesive direction.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#/studio"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/studio');
                }}
                className="touch-target inline-flex items-center px-4 py-2.5 border border-charcoal/25 text-[11px] uppercase tracking-[0.18em] text-charcoal hover:border-walnut hover:text-walnut transition-colors"
              >
                Studio &amp; Leadership &#8594;
              </a>
              <a
                href="#/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/services');
                }}
                className="touch-target inline-flex items-center px-4 py-2.5 border border-charcoal/25 text-[11px] uppercase tracking-[0.18em] text-charcoal hover:border-walnut hover:text-walnut transition-colors"
              >
                05 Services &#8594;
              </a>
            </div>
          </div>

          <div
            style={{ '--bl-stagger-delay': '190ms' } as React.CSSProperties}
            className="bl-stagger-item lg:col-span-7 border-t border-charcoal/15 pt-5"
          >
            <div key={selectedInlineProject.id} className="bl-panel-morph space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
                  Spatial &amp; Material Snapshot
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PROJECTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setInlineProjectId(item.id)}
                      className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                        item.id === selectedInlineProject.id
                          ? 'bg-charcoal text-alabaster border-charcoal'
                          : 'border-charcoal/18 text-charcoal/80 hover:border-walnut hover:text-walnut'
                      }`}
                    >
                      {item.number}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                <div className="sm:col-span-5 overflow-hidden bg-marble aspect-[4/3]">
                  <SafeImage
                    src={selectedInlineProject.images[2] || selectedInlineProject.images[0]}
                    alt={selectedInlineProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-stonegray">
                      {selectedInlineProject.category} · {selectedInlineProject.location}
                    </div>
                    <h3 className="font-display-tight text-xl font-semibold uppercase text-charcoal">
                      {selectedInlineProject.title}
                    </h3>
                  </div>
                  <p className="text-xs text-stonegray leading-relaxed">
                    {selectedInlineProject.overview}
                  </p>
                  <div className="space-y-1.5">
                    <div className="text-[10px] uppercase tracking-[0.16em] text-walnut font-medium">
                      Primary Material Palette
                    </div>
                    <MaterialSwatchesCompact
                      materials={selectedInlineProject.materials}
                      interactive={false}
                    />
                  </div>
                  <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                    <ProjectSocialLinks socialLinks={selectedInlineProject.socialLinks} compact />
                    <a
                      href={`#/projects/${selectedInlineProject.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#/projects/${selectedInlineProject.id}`);
                      }}
                      className="text-[10px] uppercase tracking-[0.18em] text-walnut hover:text-charcoal font-medium"
                    >
                      Open Full Case Study &#8594;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Turnkey Execution Methodology */}
      <section
        data-hud-axis="AXIS E · TURNKEY"
        data-hud-el="EL +14.40m"
        className="bl-scroll-reveal bg-[#172847] text-alabaster"
      >
        <div className="bl-axis-draw w-full" aria-hidden="true">
          <BoldPatternStrip heightClass="h-3" />
        </div>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-8">
          <div
            className="bl-stagger-item flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-6"
            style={{ '--bl-stagger-delay': '80ms' } as React.CSSProperties}
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-brass">
                <span className="bl-shot-badge bl-shot-badge-turnkey">TURNKEY</span>
                <span>03 · Site-to-Finish Execution Methodology</span>
              </div>
              <h2 className="font-display-tight text-3xl sm:text-[2.75rem] font-semibold uppercase tracking-[-0.025em]">
                One Vision. One Team.{' '}
                <span className="font-editorial italic font-normal lowercase text-4xl sm:text-[3.5rem] text-warmsand">
                  Complete Execution.
                </span>
              </h2>
            </div>
            <a
              href="#/approach"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/approach');
              }}
              className="text-[11px] uppercase tracking-[0.2em] text-brass hover:text-alabaster transition-colors py-1"
            >
              Full Approach &amp; Materials &#8594;
            </a>
          </div>
          <TurnkeyRoadmap />
        </div>
      </section>

      {/* Client Voice & Consultation CTA */}
      <section
        data-hud-axis="AXIS F · CONSULTATION"
        data-hud-el="EL +17.20m"
        className="bl-scroll-reveal py-9 sm:py-12 bl-blueprint-grid-subtle"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            <div
              style={{ '--bl-stagger-delay': '70ms' } as React.CSSProperties}
              className="bl-stagger-item lg:col-span-7 bg-white border border-charcoal/12 border-l-4 border-l-walnut rounded-lg p-5 sm:p-6 lg:p-7 shadow-[0_6px_20px_rgba(16,29,54,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="text-[10px] sm:text-[11px] font-display-tight font-semibold uppercase tracking-[0.22em] text-walnut mb-2">
                  Client Voice
                </div>
                <blockquote className="font-editorial text-xl sm:text-2xl lg:text-[1.7rem] leading-[1.35] text-charcoal">
                  &ldquo;BOLD LINES handled every stage from bare plot to final handover with complete
                  cost transparency and extraordinary joinery craft.&rdquo;
                </blockquote>
              </div>
              <div className="mt-3.5 pt-2.5 border-t border-charcoal/10 text-[10px] sm:text-[11px] font-display-tight font-medium uppercase tracking-[0.18em] text-stonegray">
                VIKRAMADITYA &amp; MEERA SINGHANIA · THE LATERITE COURTYARD HOUSE, ALIBAUG
              </div>
            </div>

            <div
              style={{ '--bl-stagger-delay': '190ms' } as React.CSSProperties}
              className="bl-stagger-item lg:col-span-5 rounded-lg bg-gradient-to-br from-[#0B1730] via-[#132A56] to-[#1E488F] text-alabaster p-5 sm:p-6 lg:p-7 shadow-[0_12px_28px_rgba(10,19,36,0.18)] flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <h2 className="font-editorial text-2xl sm:text-[1.75rem] lg:text-[1.95rem] leading-[1.18] text-alabaster">
                  Have a plot, a space or an idea?
                </h2>
                <p className="text-xs sm:text-sm text-alabaster/85 leading-relaxed">
                  Tell us what you are planning. Our principal architects review every brief and
                  reply within one working day.
                </p>
              </div>
              <div>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/contact');
                  }}
                  data-cursor="BOOK"
                  className="touch-target inline-flex items-center justify-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 bg-white text-charcoal rounded-md font-display-tight text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-alabaster hover:text-walnut transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.16)]"
                >
                  <span>Book a Consultation</span>
                  <span aria-hidden="true">&#8594;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
