import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS, STUDIO_LEADERSHIP } from '../data/studioData';
import { BoldLinesLogo } from './BoldLinesLogo';
import { SafeImage } from './SafeImage';

interface StudioDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
}

export function StudioDrawer({ isOpen, onClose, onNavigate }: StudioDrawerProps) {
  const [rendered, setRendered] = useState(isOpen);
  const [animateOpen, setAnimateOpen] = useState(false);
  const [towerVisible, setTowerVisible] = useState(false);
  const [builtCount, setBuiltCount] = useState(8);
  const [crownBuilt, setCrownBuilt] = useState(true);
  const [statusLabel, setStatusLabel] = useState('Scroll to explore');
  const [activeLeaderIdx, setActiveLeaderIdx] = useState(0);

  const panelRef = useRef<HTMLDivElement>(null);
  const dossierRef = useRef<HTMLDivElement>(null);
  const leaderTrackRef = useRef<HTMLDivElement>(null);
  const towerHideTimerRef = useRef<number | null>(null);

  const updateTowerProgress = useCallback(() => {
    const list = dossierRef.current;
    const panel = panelRef.current;
    const totalFloors = 8;

    const listMax = list ? Math.max(0, list.scrollHeight - list.clientHeight) : 0;
    const listRatio = listMax > 0 && list ? Math.min(1, Math.max(0, list.scrollTop / listMax)) : 0;

    const panelMax = panel ? Math.max(0, panel.scrollHeight - panel.clientHeight) : 0;
    const panelRatio =
      panelMax > 0 && panel ? Math.min(1, Math.max(0, panel.scrollTop / panelMax)) : 0;

    const ratio = listMax > 0 ? Math.max(listRatio, panelRatio) : panelRatio;
    const nextBuilt =
      listMax === 0 && panelMax === 0 ? totalFloors : Math.max(1, Math.ceil(ratio * totalFloors));
    setBuiltCount(nextBuilt);
    setCrownBuilt(ratio >= 0.96 || (listMax === 0 && panelMax === 0));

    if ((listMax === 0 && panelMax === 0) || ratio >= 0.96) {
      setStatusLabel('Tower complete');
    } else if (ratio > 0.04) {
      setStatusLabel('Building tower');
    } else {
      setStatusLabel('Scroll to explore');
    }
  }, []);

  const revealTowerWhileScrolling = useCallback(() => {
    updateTowerProgress();
    setTowerVisible(true);
    if (towerHideTimerRef.current !== null) {
      window.clearTimeout(towerHideTimerRef.current);
    }
    towerHideTimerRef.current = window.setTimeout(() => {
      setTowerVisible(false);
      towerHideTimerRef.current = null;
    }, 700);
  }, [updateTowerProgress]);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setTowerVisible(false);
      const raf = window.requestAnimationFrame(() => {
        setAnimateOpen(true);
        updateTowerProgress();
      });
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.cancelAnimationFrame(raf);
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', onKey);
        if (towerHideTimerRef.current !== null) {
          window.clearTimeout(towerHideTimerRef.current);
          towerHideTimerRef.current = null;
        }
      };
    } else {
      setAnimateOpen(false);
      setTowerVisible(false);
      const t = window.setTimeout(() => setRendered(false), 320);
      return () => window.clearTimeout(t);
    }
  }, [isOpen, onClose, updateTowerProgress]);

  const handleLeaderScroll = () => {
    const el = leaderTrackRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    setActiveLeaderIdx(el.scrollLeft / maxScroll > 0.45 ? 1 : 0);
  };

  if (!rendered) return null;

  const leaders = [STUDIO_LEADERSHIP.current, STUDIO_LEADERSHIP.founder];
  const floorSpecs = [
    { idx: 7, x: 13, y: 36, w: 30, h: 24, fill: '#172847', winFill: '#DEC8A8', wx: [17, 25.5, 34], ww: 5, wy: 42, wh: 10 },
    { idx: 6, x: 12, y: 63, w: 32, h: 25, fill: '#101D36', winFill: '#E5D7C1', wx: [16, 25.5, 35], ww: 5, wy: 69, wh: 11 },
    { idx: 5, x: 11, y: 91, w: 34, h: 25, fill: '#1E488F', winFill: '#F6F2EA', wx: [16, 25.25, 34.5], ww: 5.5, wy: 97, wh: 11 },
    { idx: 4, x: 10, y: 119, w: 36, h: 26, fill: '#172847', winFill: '#DEC8A8', wx: [15, 25, 35], ww: 6, wy: 125, wh: 12 },
    { idx: 3, x: 9, y: 148, w: 38, h: 26, fill: '#101D36', winFill: '#E5D7C1', wx: [14.5, 25, 35.5], ww: 6, wy: 154, wh: 12 },
    { idx: 2, x: 8.5, y: 177, w: 39, h: 27, fill: '#1E488F', winFill: '#F6F2EA', wx: [14, 24.75, 35.5], ww: 6.5, wy: 183, wh: 13 },
    { idx: 1, x: 8, y: 207, w: 40, h: 27, fill: '#172847', winFill: '#DEC8A8', wx: [13.5, 24.75, 36], ww: 6.5, wy: 213, wh: 13 },
    { idx: 0, x: 7, y: 237, w: 42, h: 31, fill: '#101D36', winFill: '#C8AE86', wx: [13, 23.5, 36], ww: 7, wy: 245, wh: 23 },
  ];

  return (
    <div
      id="studio-drawer"
      role="dialog"
      aria-modal="true"
      aria-hidden={!animateOpen}
      aria-label="BOLD LINES Studio Navigation and Leadership"
      className={`fixed inset-0 z-50 flex justify-end ${animateOpen ? 'is-drawer-open pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div
        id="studio-drawer-backdrop"
        aria-label="Close drawer and return to page"
        onClick={onClose}
        className="fixed inset-0 bg-ink/55 backdrop-blur-[2px] cursor-pointer"
      />

      <div
        id="drawer-left-tower-wrap"
        aria-hidden="true"
        className={`pointer-events-none fixed inset-y-0 left-0 z-[5] w-[25%] flex flex-col items-center justify-center px-2 sm:px-4 select-none transition-opacity duration-200 ${
          towerVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-2.5 px-2.5 py-3.5 rounded-lg">
          <span
            id="drawer-dossiers-scroll-status"
            className="text-[9px] font-mono uppercase tracking-[0.14em] text-warmsand font-semibold text-center leading-tight"
          >
            {statusLabel}
          </span>
          <svg id="drawer-scroll-tower" className="bl-tower-svg" viewBox="0 0 56 276" fill="none">
            <rect x="6" y="20" width="44" height="248" stroke="#F6F2EA" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="2" y1="268" x2="54" y2="268" stroke="#DEC8A8" strokeOpacity="0.65" strokeWidth="1.5" />
            <g className={`bl-tower-crown ${crownBuilt ? 'is-built' : ''}`}>
              <line x1="28" y1="4" x2="28" y2="22" stroke="#6E9BE0" strokeWidth="1.8" />
              <polygon points="14,34 28,20 42,34" fill="#172847" stroke="#DEC8A8" strokeWidth="1.2" />
            </g>
            {floorSpecs.map((fl) => (
              <g key={fl.idx} className={`bl-tower-floor ${fl.idx < builtCount ? 'is-built' : ''}`}>
                <rect x={fl.x} y={fl.y} width={fl.w} height={fl.h} fill={fl.fill} stroke="#DEC8A8" strokeWidth={fl.idx === 0 ? 1.2 : 1} />
                <rect x={fl.wx[0]} y={fl.wy} width={fl.ww} height={fl.wh} fill={fl.winFill} />
                <rect x={fl.wx[1]} y={fl.wy} width={fl.idx === 0 ? 9 : fl.ww} height={fl.wh} fill={fl.idx === 0 ? '#F6F2EA' : fl.winFill} />
                <rect x={fl.wx[2]} y={fl.wy} width={fl.ww} height={fl.wh} fill={fl.winFill} />
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div
        ref={panelRef}
        id="studio-drawer-panel"
        onScroll={revealTowerWhileScrolling}
        className="relative z-10 w-[75%] max-w-3xl h-full bl-drawer-navy-surface text-charcoal border-l border-charcoal/20 shadow-[-24px_0_64px_rgba(16,29,54,0.28)] overflow-y-auto overflow-x-hidden flex flex-col justify-between"
      >
        <div className="w-full px-4 sm:px-7 lg:px-9 py-4 sm:py-6 flex-1 flex flex-col justify-between gap-6">
          <div className="-mx-4 sm:-mx-7 lg:-mx-9 -mt-4 sm:-mt-6 px-4 sm:px-7 lg:px-9 py-3.5 bg-[#101D36] text-alabaster border-b border-warmsand/25 flex items-center justify-between shrink-0">
            <div className="flex flex-col gap-1">
              <BoldLinesLogo variant="dark" className="h-7 sm:h-8 w-auto self-start" />
              <span className="text-[9px] uppercase tracking-[0.18em] text-warmsand font-medium">
                Architecture · Interior Design · Turnkey
              </span>
            </div>

            <button
              type="button"
              id="studio-drawer-close-btn"
              aria-label="Close Navigation Drawer"
              onClick={onClose}
              className="touch-target w-11 h-11 border border-warmsand/40 bg-[#172847] text-[10px] uppercase tracking-[0.18em] text-alabaster hover:border-warmsand hover:text-warmsand transition-colors cursor-pointer shrink-0 inline-flex items-center justify-center"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <line x1="2.5" y1="2.5" x2="11.5" y2="11.5" />
                <line x1="11.5" y1="2.5" x2="2.5" y2="11.5" />
              </svg>
            </button>
          </div>

          <div className="space-y-6 my-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div
                className="lg:col-span-5 bl-drawer-stagger space-y-3"
                style={{ '--bl-drawer-delay': '30ms' } as React.CSSProperties}
              >
                <div className="text-[10px] uppercase tracking-[0.24em] text-walnut font-semibold">
                  Primary Destinations
                </div>
                <nav aria-label="Drawer Primary Navigation" className="flex flex-col gap-1.5">
                  {[
                    { label: 'Home', route: '#/home' },
                    { label: 'Projects', route: '#/projects' },
                    { label: 'Studio', route: '#/studio' },
                    { label: 'Contact', route: '#/contact' },
                  ].map((item) => (
                    <a
                      key={item.route}
                      href={item.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.route);
                      }}
                      className="drawer-nav-link flex items-center py-1.5 font-display-tight text-2xl sm:text-3xl uppercase tracking-tight leading-[1.12] text-charcoal hover:text-walnut transition-colors"
                    >
                      <span>{item.label}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div
                id="drawer-portfolio-dossiers"
                className="lg:col-span-7 bl-drawer-stagger pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-charcoal/15 lg:pl-6 space-y-3"
                style={{ '--bl-drawer-delay': '80ms' } as React.CSSProperties}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-walnut font-semibold">
                    Portfolio Dossiers (01 — 08)
                  </span>
                  <a
                    href="#/projects"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#/projects');
                    }}
                    className="drawer-nav-link text-[10px] uppercase tracking-[0.18em] text-stonegray hover:text-walnut transition-colors"
                  >
                    View Index &#8594;
                  </a>
                </div>
                <div
                  ref={dossierRef}
                  id="drawer-dossiers-list"
                  onScroll={revealTowerWhileScrolling}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 max-h-[276px] overflow-y-auto pr-1"
                >
                  {PROJECTS.map((proj) => (
                    <a
                      key={proj.id}
                      href={`#/projects/${proj.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#/projects/${proj.id}`);
                      }}
                      className="drawer-nav-link group flex items-center gap-3.5 py-2.5 border-b border-charcoal/12 hover:border-walnut transition-colors"
                    >
                      <div className="w-16 h-12 shrink-0 overflow-hidden bg-marble border border-charcoal/15">
                        <SafeImage
                          src={proj.images[0]}
                          alt={proj.title}
                          className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1 text-[9px] font-mono tracking-[0.16em] text-walnut">
                          <span>
                            <span className="font-tech">{proj.number}</span> · {proj.filterGroup}
                          </span>
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity">&#8594;</span>
                        </div>
                        <div className="font-display-tight text-sm font-medium uppercase tracking-tight text-charcoal group-hover:text-walnut transition-colors truncate mt-0.5">
                          {proj.title}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div
              id="drawer-leadership-carousel"
              className="bl-drawer-stagger pt-4 border-t border-charcoal/15 space-y-2.5"
              style={{ '--bl-drawer-delay': '130ms' } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase tracking-[0.24em] text-walnut font-semibold">
                  Studio Leadership
                </span>
                <div id="drawer-leader-dots" className="flex items-center gap-1.5" aria-hidden="true">
                  {leaders.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all ${
                        activeLeaderIdx === i ? 'w-5 bg-walnut' : 'w-2 bg-charcoal/25'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div
                ref={leaderTrackRef}
                id="drawer-leadership-track"
                onScroll={handleLeaderScroll}
                className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
              >
                {leaders.map((leader) => (
                  <article
                    key={leader.name}
                    className="snap-start shrink-0 w-[86%] sm:w-[48%] bg-[#102040] text-alabaster border border-warmsand/35 p-3.5 flex items-center gap-3.5"
                  >
                    <div className="bl-portrait-frame w-20 h-16 shrink-0 border border-warmsand/30">
                      <SafeImage
                        src={leader.portraitUrl}
                        alt={leader.portraitAlt}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="text-[9px] uppercase tracking-[0.18em] text-warmsand truncate">
                        {leader.roleTag}
                      </div>
                      <div className="font-display-tight text-sm font-semibold uppercase text-alabaster truncate">
                        {leader.name}
                      </div>
                      <div className="text-[10px] text-[#C5D2E6] truncate">{leader.designation}</div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-charcoal/15 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] text-stonegray shrink-0">
            <span>Architecture · Interior Design · Turnkey Execution</span>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/contact');
              }}
              className="drawer-nav-link text-walnut font-semibold uppercase tracking-[0.2em] hover:text-charcoal transition-colors py-1"
            >
              Start a Project &#8594;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
