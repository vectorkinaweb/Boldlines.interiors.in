import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/studioData';
import { MultiAngleGallery } from '../components/MultiAngleGallery';
import { MaterialPaletteBoard, MaterialLookupPanel } from '../components/MaterialLookup';
import { ProjectSocialLinks } from '../components/BoldLinesLogo';
import { SafeImage } from '../components/SafeImage';
import { LightboxPayload } from '../components/ImageZoomLightbox';

interface ProjectDetailPageProps {
  projectId: string;
  onNavigate: (route: string) => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ProjectDetailPage({
  projectId,
  onNavigate,
  onOpenLightbox,
}: ProjectDetailPageProps) {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  const project = idx >= 0 ? PROJECTS[idx] : PROJECTS[0];
  const prevProj = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProj = PROJECTS[(idx + 1) % PROJECTS.length];
  const [selectedMat, setSelectedMat] = useState<string | null>(null);
  const [descHeight, setDescHeight] = useState<number | null>(null);
  const descBoxRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ active: boolean; startY: number; startHeight: number; pointerId: number }>({
    active: false,
    startY: 0,
    startHeight: 150,
    pointerId: -1,
  });

  useEffect(() => {
    setSelectedMat(null);
    setDescHeight(null);
  }, [projectId]);

  const handleResizeDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = descBoxRef.current;
    if (!box) return;
    e.preventDefault();
    const startHeight = box.getBoundingClientRect().height || 120;
    setDescHeight(Math.round(startHeight));
    dragRef.current = {
      active: true,
      startY: e.clientY,
      startHeight,
      pointerId: e.pointerId,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleResizeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || e.pointerId !== dragRef.current.pointerId) return;
    e.preventDefault();
    const nextH = Math.min(
      420,
      Math.max(64, Math.round(dragRef.current.startHeight + (e.clientY - dragRef.current.startY)))
    );
    setDescHeight(nextH);
  };

  const handleResizeEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || e.pointerId !== dragRef.current.pointerId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    dragRef.current.active = false;
  };

  return (
    <article className="bl-scroll-reveal py-8 sm:py-14 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto space-y-10">
      <div className="border-b border-charcoal/14 pb-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
          <span>
            Project <span className="font-tech">{project.number}</span> · {project.category}
          </span>
          <a
            href="#/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/projects');
            }}
            className="text-stonegray hover:text-charcoal py-1"
          >
            &#8592; All Projects
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
          <div className="lg:col-span-7">
            <h1 className="font-display-tight text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase leading-[0.98] tracking-[-0.03em]">
              {project.title}
            </h1>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-3 p-3 bg-white border border-charcoal/12 rounded-lg text-xs">
            <div className="min-w-0">
              <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-walnut block">
                Typology
              </span>
              <span className="font-medium text-charcoal truncate block">
                {project.projectType}
              </span>
            </div>
            <div className="min-w-0 border-l border-charcoal/10 pl-3">
              <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-walnut block">
                Scope
              </span>
              <span className="font-medium text-charcoal truncate block">{project.duration}</span>
            </div>
            <div className="min-w-0 border-l border-charcoal/10 pl-3">
              <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-walnut block">
                Location
              </span>
              <span className="font-medium text-charcoal truncate block">{project.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7">
          <MultiAngleGallery
            project={project}
            galleryUid={`detail-${project.id}`}
            aspectClass="aspect-[16/10]"
            onOpenLightbox={onOpenLightbox}
          />
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[10px] uppercase tracking-[0.22em] text-walnut font-semibold">
                Project Overview
              </h2>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-stonegray">
                Adjustable Panel
              </span>
            </div>
            <div
              ref={descBoxRef}
              data-resizable-desc-box={`detail-${project.id}`}
              className="text-sm text-charcoal/90 leading-relaxed overflow-y-auto pr-1"
              style={descHeight !== null ? { maxHeight: 'none', height: `${descHeight}px` } : { maxHeight: '150px' }}
            >
              {project.overview}
            </div>
            <div
              role="separator"
              tabIndex={0}
              aria-orientation="horizontal"
              aria-label="Drag up or down to resize project description"
              data-resize-desc-handle={`detail-${project.id}`}
              onPointerDown={handleResizeDown}
              onPointerMove={handleResizeMove}
              onPointerUp={handleResizeEnd}
              onPointerCancel={handleResizeEnd}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  const cur = descHeight ?? (descBoxRef.current?.getBoundingClientRect().height || 150);
                  setDescHeight(Math.min(420, Math.round(cur + 24)));
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  const cur = descHeight ?? (descBoxRef.current?.getBoundingClientRect().height || 150);
                  setDescHeight(Math.max(64, Math.round(cur - 24)));
                }
              }}
              className="group w-full py-1 flex items-center justify-center gap-2 cursor-ns-resize touch-none select-none rounded border border-charcoal/10 bg-white/70 hover:border-walnut transition-colors"
            >
              <span className="w-8 h-1 rounded-full bg-charcoal/25 group-hover:bg-walnut" aria-hidden="true" />
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-stonegray group-hover:text-walnut">
                Drag Description
              </span>
              <span className="w-8 h-1 rounded-full bg-charcoal/25 group-hover:bg-walnut" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-4 border-t border-charcoal/14">
            <div className="space-y-1">
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
                Design Concept
              </h3>
              <p className="text-xs sm:text-sm text-stonegray leading-relaxed">{project.concept}</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
                Architectural Approach
              </h3>
              <p className="text-xs sm:text-sm text-stonegray leading-relaxed">
                {project.architecturalApproach}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-charcoal/14 flex flex-wrap items-center justify-between gap-3">
            <ProjectSocialLinks socialLinks={project.socialLinks} compact={false} />
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/contact');
              }}
              className="touch-target inline-flex items-center justify-center px-5 py-2.5 bg-charcoal text-alabaster text-[10px] font-medium uppercase tracking-[0.2em] hover:bg-walnut transition-colors shrink-0"
            >
              Enquire Similar Project &#8594;
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        {project.spatialNotes.map((sn, i) => (
          <div key={sn.zone} className="p-4 bg-white border border-charcoal/12 rounded-lg space-y-1.5">
            <div className="text-[10px] font-mono text-walnut font-semibold">
              <span className="font-tech">0{i + 1}</span> · {sn.zone}
            </div>
            <p className="text-xs sm:text-sm text-stonegray leading-relaxed">{sn.note}</p>
          </div>
        ))}
      </div>

      <div className="pt-6 border-t border-charcoal/14 space-y-4">
        <div className="text-[10px] uppercase tracking-[0.22em] text-walnut font-semibold">
          Material Palette &amp; Finish Specifications
        </div>
        <MaterialPaletteBoard
          materials={project.materials}
          activeMaterial={selectedMat}
          onSelectMaterial={(name) =>
            setSelectedMat((prev) => (prev === name ? null : name))
          }
        />
        <MaterialLookupPanel
          activeMaterial={selectedMat}
          onClear={() => setSelectedMat(null)}
          onNavigate={onNavigate}
        />
      </div>

      {project.referenceImages.length > 0 && (
        <div className="pt-6 border-t border-charcoal/14 space-y-4">
          <div className="text-[10px] uppercase tracking-[0.22em] text-walnut font-semibold">
            Reference &amp; Detail Board · {project.title}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.referenceImages.map((ref) => (
              <figure
                key={ref.title}
                className="border border-charcoal/14 bg-marble/45 overflow-hidden"
              >
                <div className="aspect-[16/10] overflow-hidden bg-marble">
                  <SafeImage
                    src={ref.src}
                    alt={ref.title || ref.caption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 space-y-1">
                  <div className="text-[9px] uppercase tracking-[0.18em] text-walnut font-semibold">
                    {ref.category}
                  </div>
                  <div className="font-display-tight text-sm font-semibold uppercase text-charcoal">
                    {ref.title}
                  </div>
                  <p className="text-xs text-stonegray leading-relaxed">{ref.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      <div className="pt-8 border-t border-charcoal/14 flex flex-wrap items-center justify-between gap-4">
        <a
          href={`#/projects/${prevProj.id}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`#/projects/${prevProj.id}`);
          }}
          className="touch-target inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-charcoal hover:text-walnut transition-colors"
        >
          <span>&#8592; Prev: {prevProj.title}</span>
        </a>
        <a
          href={`#/projects/${nextProj.id}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`#/projects/${nextProj.id}`);
          }}
          className="touch-target inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-charcoal hover:text-walnut transition-colors"
        >
          <span>Next: {nextProj.title} &#8594;</span>
        </a>
      </div>
    </article>
  );
}
