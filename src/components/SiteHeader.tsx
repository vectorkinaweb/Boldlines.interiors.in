import React, { useEffect, useState } from 'react';
import { BoldLinesLogo } from './BoldLinesLogo';

interface SiteHeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenDrawer: () => void;
  isDrawerOpen: boolean;
}

const NAV_ITEMS = [
  { key: 'home', label: 'Home', route: '#/home' },
  { key: 'studio', label: 'Studio', route: '#/studio' },
  { key: 'projects', label: 'Projects', route: '#/projects' },
  { key: 'services', label: 'Services', route: '#/services' },
  { key: 'approach', label: 'Approach', route: '#/approach' },
  { key: 'contact', label: 'Contact', route: '#/contact' },
];

export function SiteHeader({
  currentRoute,
  onNavigate,
  onOpenDrawer,
  isDrawerOpen,
}: SiteHeaderProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastY + 8) {
        setHidden(true);
      } else if (y < lastY - 6 || y < 80) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryKey = currentRoute.startsWith('#/projects/')
    ? 'projects'
    : currentRoute.replace('#/', '');

  return (
    <header
      id="site-header"
      className={`bl-header-intro sticky top-0 z-40 bg-alabaster/95 backdrop-blur-md border-b border-charcoal/14 ${
        hidden && !isDrawerOpen ? 'is-header-hidden' : ''
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-14 sm:h-16 py-2 flex items-center justify-between gap-3 sm:gap-4">
        <a
          href="#/home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/home');
          }}
          data-cursor="HOME"
          aria-label="BOLD LINES Home"
          className="group flex items-center shrink-0 py-1 focus:outline-none whitespace-nowrap"
        >
          <BoldLinesLogo
            variant="light"
            className="h-7 sm:h-9 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/90"
        >
          {NAV_ITEMS.map((item) => {
            const isMatch = primaryKey === item.key;
            return (
              <a
                key={item.key}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className={`py-1 border-b transition-colors whitespace-nowrap shrink-0 ${
                  isMatch
                    ? 'text-walnut border-walnut'
                    : 'border-transparent hover:text-walnut'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/contact');
            }}
            data-cursor="ENQUIRE"
            className="touch-target inline-flex items-center justify-center px-3.5 sm:px-4 py-2 bg-charcoal text-alabaster text-[10px] font-medium uppercase tracking-[0.18em] hover:bg-walnut transition-colors whitespace-nowrap"
          >
            Start a Project
          </a>

          <button
            type="button"
            id="studio-drawer-open-btn"
            data-cursor="STUDIO"
            aria-label="Open Studio Directory and Leadership Drawer"
            aria-expanded={isDrawerOpen}
            aria-controls="studio-drawer"
            onClick={onOpenDrawer}
            className="touch-target inline-flex items-center justify-center w-11 h-11 border border-charcoal/20 text-charcoal hover:border-walnut hover:text-walnut transition-colors cursor-pointer"
          >
            <svg width="17" height="13" viewBox="0 0 18 14" fill="none" aria-hidden="true">
              <line x1="0" y1="2" x2="18" y2="2" stroke="currentColor" strokeWidth="1.5" />
              <line x1="0" y1="7" x2="18" y2="7" stroke="currentColor" strokeWidth="1.5" />
              <line x1="0" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
