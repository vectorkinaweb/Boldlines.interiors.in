import React, { useState } from 'react';
import { PROJECTS } from '../data/studioData';
import { SafeImage } from '../components/SafeImage';
import { ProjectSocialLinks } from '../components/BoldLinesLogo';

interface ProjectsPageProps {
  onNavigate: (route: string) => void;
  onOpenProjectModal: (projectId: string) => void;
}

const FILTERS = ['All', 'Residential', 'Masterplanning', 'Institutional', 'Hospitality'];

export function ProjectsPage({ onNavigate, onOpenProjectModal }: ProjectsPageProps) {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('All');

  const visibleProjects =
    activeCategoryFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeCategoryFilter);

  return (
    <section className="bl-scroll-reveal py-14 sm:py-20 bl-blueprint-grid-subtle">
      <div className="px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-charcoal/14 pb-8">
          <div className="space-y-2">
            <div className="text-[10px] uppercase tracking-[0.24em] text-walnut font-semibold">
              03 · Portfolio Index
            </div>
            <h1 className="font-display-tight text-3xl sm:text-5xl font-semibold uppercase tracking-[-0.03em]">
              Selected{' '}
              <span className="font-editorial italic font-normal lowercase text-4xl sm:text-6xl text-walnut">
                works
              </span>{' '}
              (0{visibleProjects.length})
            </h1>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((cat) => {
              const isSelected = activeCategoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategoryFilter(cat)}
                  className={`touch-target px-4 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-charcoal text-alabaster border-charcoal'
                      : 'bg-white border-charcoal/20 text-charcoal hover:border-walnut hover:text-walnut'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12">
          {visibleProjects.map((proj, idx) => {
            const isWide = idx % 3 === 0;
            const fg = proj.filterGroup.toLowerCase();
            const shotType =
              fg.includes('masterplanning') || fg.includes('institutional')
                ? { label: 'ARCHITECTURE', cls: 'bl-shot-badge-arch' }
                : proj.duration.toLowerCase().includes('turnkey')
                ? { label: 'TURNKEY', cls: 'bl-shot-badge-turnkey' }
                : { label: 'INTERIOR', cls: 'bl-shot-badge-int' };

            return (
              <article
                key={proj.id}
                className={`${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                } flex flex-col justify-between space-y-3.5 bg-white border border-charcoal/12 rounded-xl p-4 shadow-[0_6px_20px_rgba(16,29,54,0.04)]`}
              >
                <div>
                  <a
                    href={`#/projects/${proj.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#/projects/${proj.id}`);
                    }}
                    data-cursor="OPEN STUDY"
                    className="arch-photo-trigger block"
                  >
                    <div
                      className={`arch-photo-wrap overflow-hidden rounded-lg bg-marble ${
                        isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      } relative`}
                    >
                      <SafeImage
                        src={proj.images[0]}
                        alt={proj.title}
                        className="w-full h-full object-cover"
                      />
                      <span className={`bl-shot-badge ${shotType.cls} absolute top-3 left-3`}>
                        {shotType.label}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 bg-ink/82 text-alabaster font-tech text-[9px] uppercase tracking-[0.14em]">
                        {proj.number} · {proj.filterGroup}
                      </span>
                    </div>
                  </a>

                  <div className="pt-4 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-stonegray">
                      <span>{proj.category}</span>
                      <span>{proj.scope}</span>
                    </div>
                    <h2 className="font-display-tight text-xl sm:text-2xl font-semibold uppercase tracking-tight">
                      <a
                        href={`#/projects/${proj.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`#/projects/${proj.id}`);
                        }}
                        className="hover:text-walnut transition-colors"
                      >
                        {proj.title}
                      </a>
                    </h2>
                    <p className="text-xs sm:text-sm text-stonegray leading-relaxed">
                      {proj.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-charcoal/12 flex flex-wrap items-center justify-between gap-3">
                  <ProjectSocialLinks socialLinks={proj.socialLinks} compact />
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenProjectModal(proj.id)}
                      className="text-[10px] uppercase tracking-[0.18em] text-stonegray hover:text-charcoal cursor-pointer py-1"
                    >
                      Quick Modal
                    </button>
                    <a
                      href={`#/projects/${proj.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#/projects/${proj.id}`);
                      }}
                      className="text-[10px] font-medium uppercase tracking-[0.18em] text-walnut hover:text-charcoal py-1"
                    >
                      Full Dossier &#8594;
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
