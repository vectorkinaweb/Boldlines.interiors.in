import React, { useEffect } from 'react';
import { PROJECTS, ProjectItem } from '../data/studioData';
import { MultiAngleGallery } from './MultiAngleGallery';
import { MaterialSwatchesCompact } from './MaterialLookup';
import { ProjectSocialLinks } from './BoldLinesLogo';
import { SafeImage } from './SafeImage';
import { LightboxPayload } from './ImageZoomLightbox';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (route: string) => void;
  onSelectProject: (projectId: string) => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
  onSelectProject,
  onOpenLightbox,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const related = PROJECTS.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <div
      id="project-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 bg-ink/96 backdrop-blur-md overflow-y-auto p-2.5 sm:p-5 lg:p-8 transition-opacity duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-w-5xl mx-auto bg-alabaster text-charcoal border border-brass/35 shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden my-2 sm:my-4">
        <div className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-6 py-2.5 border-b border-charcoal/12 bg-alabaster/95 backdrop-blur-xs">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-walnut truncate">
            <span id="modal-project-category">
              <span className="font-tech">{project.number}</span> · {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span id="modal-project-tag" className="text-stonegray truncate">
              {project.scope}
            </span>
          </div>
          <button
            type="button"
            id="close-project-modal-btn"
            onClick={onClose}
            className="touch-target px-3.5 py-1.5 bg-charcoal text-alabaster text-[10px] uppercase tracking-[0.18em] hover:bg-walnut transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1.5"
          >
            <span>Close</span>
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <line x1="2" y1="2" x2="10" y2="10" />
              <line x1="10" y1="2" x2="2" y2="10" />
            </svg>
          </button>
        </div>

        <div id="modal-project-body" className="p-4 sm:p-6 lg:p-8 space-y-6">
          <div key={project.id} className="bl-panel-morph space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="lg:col-span-7">
                <MultiAngleGallery
                  project={project}
                  galleryUid={`modal-${project.id}`}
                  aspectClass="aspect-[16/10]"
                  onOpenLightbox={onOpenLightbox}
                />
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-1">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
                    {project.projectType} · {project.location}
                  </div>
                  <h2
                    id="modal-project-title"
                    className="font-display-tight text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-charcoal"
                  >
                    {project.title}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-charcoal/90 leading-relaxed">
                  {project.overview}
                </p>
                <div className="pt-3 border-t border-charcoal/14 space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-charcoal font-semibold">
                    Key Materials
                  </div>
                  <MaterialSwatchesCompact materials={project.materials} interactive={false} />
                </div>
                <div className="pt-3 border-t border-charcoal/14 flex flex-wrap items-center justify-between gap-2.5">
                  <ProjectSocialLinks socialLinks={project.socialLinks} compact />
                  <a
                    href={`#/projects/${project.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onClose();
                      onNavigate(`#/projects/${project.id}`);
                    }}
                    className="touch-target inline-flex items-center px-3.5 py-2 bg-charcoal text-alabaster text-[10px] font-medium uppercase tracking-[0.18em] hover:bg-walnut transition-colors"
                  >
                    Full Dossier &#8594;
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-charcoal/15">
              <div className="text-[10px] uppercase tracking-[0.22em] text-walnut mb-3">
                Related Portfolio Studies
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectProject(rel.id)}
                    className="group text-left p-3 bg-white border border-charcoal/15 rounded-lg hover:border-walnut transition-colors flex items-center gap-3.5 cursor-pointer"
                  >
                    <SafeImage
                      src={rel.images[0]}
                      alt={rel.title}
                      className="w-16 h-14 rounded object-cover shrink-0 bg-flagstone"
                    />
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-[0.16em] text-stonegray truncate">
                        {rel.category}
                      </div>
                      <div className="font-display-tight text-sm sm:text-base font-semibold uppercase group-hover:text-walnut transition-colors truncate">
                        {rel.title}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
