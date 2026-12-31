import React from 'react';
import { MaterialSpec, PROJECTS, normalizeHexSwatch } from '../data/studioData';

export function MaterialSwatchesCompact({
  materials,
  interactive = true,
  onSelectMaterial,
}: {
  materials: MaterialSpec[];
  interactive?: boolean;
  onSelectMaterial?: (name: string) => void;
}) {
  if (!materials.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {materials.map((mat) => {
        const hex = normalizeHexSwatch(mat.swatch);
        if (!interactive) {
          return (
            <span
              key={mat.name}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-charcoal/14 text-[10px] text-charcoal/90"
            >
              <span className="w-2.5 h-2.5 border border-charcoal/25 shrink-0" style={{ backgroundColor: hex }} aria-hidden="true" />
              <span>{mat.name}</span>
            </span>
          );
        }
        return (
          <button
            key={mat.name}
            type="button"
            onClick={() => onSelectMaterial?.(mat.name)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-charcoal/14 hover:border-walnut text-[10px] text-charcoal/90 transition-colors cursor-pointer"
          >
            <span className="w-2.5 h-2.5 border border-charcoal/25 shrink-0" style={{ backgroundColor: hex }} aria-hidden="true" />
            <span>{mat.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export function MaterialPaletteBoard({
  materials,
  activeMaterial,
  onSelectMaterial,
}: {
  materials: MaterialSpec[];
  activeMaterial: string | null;
  onSelectMaterial?: (name: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
      {materials.map((mat, idx) => {
        const hex = normalizeHexSwatch(mat.swatch);
        const isHighlighted =
          Boolean(activeMaterial) &&
          activeMaterial!.toLowerCase() === mat.name.toLowerCase();
        return (
          <button
            key={mat.name}
            type="button"
            onClick={() => onSelectMaterial?.(mat.name)}
            className={`text-left pt-3 border-t transition-colors flex items-start gap-3.5 cursor-pointer ${
              isHighlighted
                ? 'border-walnut bg-marble/55 px-2.5 pb-2.5'
                : 'border-charcoal/15 hover:border-walnut'
            }`}
          >
            <div
              className="w-10 h-10 border border-charcoal/25 shrink-0 flex items-end justify-end p-1"
              style={{ backgroundColor: hex }}
            >
              <span className="text-[7.5px] font-tech px-1 bg-alabaster/90 text-charcoal">
                0{idx + 1}
              </span>
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-charcoal">{mat.name}</span>
                <span className="text-[9.5px] font-tech text-walnut">{hex}</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-stonegray">
                {mat.finish}
              </div>
              {mat.zone && (
                <div className="text-[11px] text-charcoal/75 pt-0.5">
                  Application: {mat.zone}
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function MaterialLookupPanel({
  activeMaterial,
  onClear,
  onNavigate,
}: {
  activeMaterial: string | null;
  onClear: () => void;
  onNavigate: (route: string) => void;
}) {
  if (!activeMaterial) return null;
  const query = activeMaterial.toLowerCase();
  const matches = PROJECTS.filter((p) =>
    p.materials.some(
      (m) => m.name.toLowerCase().includes(query) || query.includes(m.name.toLowerCase())
    )
  );

  return (
    <div
      className="bl-panel-morph mt-6 pt-5 border-t border-walnut/40 space-y-3"
      role="region"
      aria-live="polite"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 bg-walnut" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-walnut font-semibold">
            Material-to-Space Mapping: {activeMaterial}
          </span>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="text-[10px] uppercase tracking-[0.18em] text-stonegray hover:text-charcoal cursor-pointer py-1"
        >
          Clear Selection &#10005;
        </button>
      </div>
      {matches.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {matches.map((proj) => {
            const matchedMat =
              proj.materials.find(
                (m) =>
                  m.name.toLowerCase().includes(query) || query.includes(m.name.toLowerCase())
              ) || proj.materials[0];
            return (
              <a
                key={proj.id}
                href={`#/projects/${proj.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`#/projects/${proj.id}`);
                }}
                className="group pt-3 border-t border-charcoal/20 hover:border-walnut transition-colors block"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-stonegray">
                  <span>
                    {proj.number} · {proj.filterGroup}
                  </span>
                  <span className="text-walnut group-hover:translate-x-0.5 transition-transform">
                    Open &#8594;
                  </span>
                </div>
                <div className="font-display-tight text-base font-semibold uppercase text-charcoal mt-1">
                  {proj.title}
                </div>
                <p className="text-xs text-stonegray mt-1">
                  {matchedMat.zone || matchedMat.finish}
                </p>
              </a>
            );
          })}
        </div>
      ) : (
        <p className="text-xs text-stonegray">
          Used across bespoke residential and commercial joinery specifications.
        </p>
      )}
    </div>
  );
}
