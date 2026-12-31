import React, { useEffect, useRef, useState } from 'react';
import { BoldLinesLogo, BoldPatternStrip, SocialPlatformIcon } from './BoldLinesLogo';

interface SiteFooterProps {
  onNavigate: (route: string) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const [phone, setPhone] = useState('+00 000 000 0000');
  const [email, setEmail] = useState('studio@boldlines.in');
  const [location, setLocation] = useState(
    'Sector 3, Pocket 1 & 2, DDA SFS Flats, Dwarka, New Delhi'
  );
  const [qrOpen, setQrOpen] = useState(false);
  const qrWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!qrOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (qrWrapRef.current && !qrWrapRef.current.contains(e.target as Node)) {
        setQrOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [qrOpen]);

  return (
    <footer
      data-hud-axis="AXIS F · ARCHIVE INDEX"
      data-hud-el="EL +18.60m"
      className="bl-scroll-reveal bg-[#0B162B] text-alabaster pt-0 pb-8"
    >
      <div className="bl-axis-draw mb-11 sm:mb-14 w-full" aria-hidden="true">
        <BoldPatternStrip heightClass="h-3" dark />
      </div>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-7 border-b border-warmsand/20">
          <div className="bl-stagger-item lg:col-span-6 space-y-2.5" style={{ '--bl-stagger-delay': '80ms' } as React.CSSProperties}>
            <a
              href="#/home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/home');
              }}
              aria-label="BOLD LINES Home"
              className="inline-flex items-center"
            >
              <BoldLinesLogo variant="dark" className="h-9 sm:h-10 w-auto" />
            </a>
            <p className="text-[10px] uppercase tracking-[0.2em] text-warmsand font-medium">
              Architecture · Interior Design · Turnkey Execution
            </p>
            <p className="font-display-tight text-base sm:text-lg uppercase leading-snug text-alabaster/95 pt-1">
              Spaces shaped by intention.{' '}
              <span className="font-editorial italic font-normal lowercase text-xl text-warmsand">
                Built with precision.
              </span>
            </p>

            <nav
              aria-label="Footer Studio Navigation"
              className="pt-3 border-t border-warmsand/20 flex flex-nowrap items-center justify-between sm:justify-start sm:gap-5 font-display-tight font-medium uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[10px] sm:text-[11px] text-warmsand whitespace-nowrap"
            >
              {[
                { label: 'Home', route: '#/home' },
                { label: 'Projects', route: '#/projects' },
                { label: 'Approach', route: '#/approach' },
                { label: 'Studio', route: '#/studio' },
                { label: 'Services', route: '#/services' },
                { label: 'Contact', route: '#/contact' },
              ].map((link) => (
                <a
                  key={link.route}
                  href={link.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.route);
                  }}
                  className="py-1 hover:text-alabaster transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="bl-stagger-item lg:col-span-6 space-y-3 text-xs" style={{ '--bl-stagger-delay': '200ms' } as React.CSSProperties}>
            <div className="text-[10px] uppercase tracking-[0.2em] text-warmsand/85 font-semibold">
              Studio Contact · Dwarka Sector 3, New Delhi
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-label="Editable studio phone"
                className="w-full bg-transparent border-b border-warmsand/25 py-1 text-xs text-alabaster focus:outline-none focus:border-warmsand"
              />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Editable studio email"
                className="w-full bg-transparent border-b border-warmsand/25 py-1 text-xs text-alabaster focus:outline-none focus:border-warmsand"
              />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Editable studio location"
                className="w-full bg-transparent border-b border-warmsand/25 py-1 text-xs text-alabaster focus:outline-none focus:border-warmsand sm:col-span-2"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2.5" aria-label="Footer social links">
              <span className="text-[10px] uppercase tracking-[0.18em] text-warmsand font-semibold mr-1">
                Connect:
              </span>
              {[
                { label: 'Instagram (@_boldlines_)', platform: 'instagram', url: 'https://www.instagram.com/_boldlines_/' },
                { label: 'YouTube', platform: 'youtube', url: 'https://youtube.com/@_boldlines_' },
                { label: 'Facebook', platform: 'facebook', url: 'https://www.facebook.com/share/1A9tCwDW7Z/' },
                { label: 'Divya on LinkedIn', platform: 'linkedin', url: 'https://www.linkedin.com/in/divyamaherchandani/' },
              ].map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-warmsand/30 bg-[#101D36] text-alabaster hover:border-warmsand hover:bg-walnut transition-colors shrink-0"
                >
                  <SocialPlatformIcon platform={s.platform} size={14} />
                </a>
              ))}

              {/* BL Business Card QR Scanner Popover */}
              <div ref={qrWrapRef} className="relative inline-flex items-center">
                <button
                  type="button"
                  aria-expanded={qrOpen}
                  aria-label="Open BOLD LINES Digital Business Card QR Scanner"
                  title="BL — Scan Digital Business Card"
                  onClick={() => setQrOpen((prev) => !prev)}
                  className="h-9 px-2.5 inline-flex items-center justify-center gap-1.5 rounded-lg border border-warmsand/45 bg-[#101D36] text-warmsand hover:border-warmsand hover:bg-walnut hover:text-alabaster transition-colors shrink-0 cursor-pointer"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2" />
                  </svg>
                  <span className="font-display-tight text-[10px] font-bold tracking-[0.14em] uppercase">
                    BL
                  </span>
                </button>

                {qrOpen && (
                  <div
                    role="dialog"
                    aria-label="BOLD LINES Digital Business Card Scanner"
                    className="bl-panel-morph absolute bottom-full mb-3 right-0 sm:left-0 sm:right-auto z-40 w-[264px] rounded-2xl bg-[#F5DFCE] text-[#101D36] border border-[#101D36]/20 shadow-[0_20px_50px_rgba(3,8,20,0.45)] p-3.5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#101D36]/15">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-[#1E488F] animate-pulse shrink-0" />
                        <span className="font-display-tight text-[10px] font-semibold uppercase tracking-[0.16em] text-[#101D36] truncate">
                          BL · Business Card
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Close business card scanner"
                        onClick={() => setQrOpen(false)}
                        className="w-6 h-6 rounded-md border border-[#101D36]/20 bg-white/60 text-[#101D36] hover:bg-[#101D36] hover:text-[#F5DFCE] inline-flex items-center justify-center text-[10px] cursor-pointer shrink-0 transition-colors"
                      >
                        &#10005;
                      </button>
                    </div>

                    <div className="bg-[#F9ECE1] rounded-xl p-3.5 flex flex-col items-center justify-center border border-[#101D36]/15">
                      <svg
                        viewBox="0 0 120 120"
                        width="156"
                        height="156"
                        fill="none"
                        role="img"
                        aria-label="BOLD LINES digital business card QR preview"
                        className="w-40 h-40 rounded-md"
                      >
                        <rect width="120" height="120" rx="6" fill="#F9ECE1" />
                        <rect x="10" y="10" width="30" height="30" rx="3" stroke="#101D36" strokeWidth="4" />
                        <rect x="18" y="18" width="14" height="14" rx="1.5" fill="#101D36" />
                        <rect x="80" y="10" width="30" height="30" rx="3" stroke="#101D36" strokeWidth="4" />
                        <rect x="88" y="18" width="14" height="14" rx="1.5" fill="#101D36" />
                        <rect x="10" y="80" width="30" height="30" rx="3" stroke="#101D36" strokeWidth="4" />
                        <rect x="18" y="88" width="14" height="14" rx="1.5" fill="#101D36" />
                        <rect x="48" y="12" width="6" height="6" fill="#101D36" />
                        <rect x="60" y="12" width="12" height="6" fill="#1E488F" />
                        <rect x="48" y="24" width="12" height="6" fill="#101D36" />
                        <rect x="66" y="24" width="6" height="12" fill="#101D36" />
                        <rect x="12" y="48" width="12" height="6" fill="#101D36" />
                        <rect x="30" y="48" width="6" height="12" fill="#1E488F" />
                        <rect x="12" y="62" width="6" height="10" fill="#101D36" />
                        <rect x="24" y="66" width="14" height="6" fill="#101D36" />
                        <rect x="45" y="45" width="30" height="30" rx="5" fill="#F5DFCE" stroke="#101D36" strokeWidth="2" />
                        <text x="60" y="64" textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontSize="11" fontWeight="700" letterSpacing="1" fill="#101D36">
                          BL
                        </text>
                        <rect x="82" y="48" width="10" height="6" fill="#101D36" />
                        <rect x="98" y="48" width="12" height="6" fill="#1E488F" />
                        <rect x="82" y="60" width="6" height="14" fill="#101D36" />
                        <rect x="94" y="62" width="16" height="6" fill="#101D36" />
                        <rect x="48" y="82" width="8" height="10" fill="#101D36" />
                        <rect x="62" y="82" width="12" height="6" fill="#1E488F" />
                        <rect x="48" y="98" width="16" height="6" fill="#101D36" />
                        <rect x="70" y="94" width="6" height="14" fill="#101D36" />
                        <rect x="82" y="82" width="14" height="6" fill="#101D36" />
                        <rect x="102" y="82" width="8" height="12" fill="#1E488F" />
                        <rect x="82" y="96" width="8" height="12" fill="#101D36" />
                        <rect x="96" y="100" width="14" height="8" fill="#101D36" />
                      </svg>
                      <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#101D36] font-semibold">
                        BOLD LINES · Digital Card
                      </span>
                    </div>

                    <div className="text-[10px] leading-relaxed text-[#101D36]/80 flex items-center justify-between gap-2">
                      <span className="truncate font-medium">Dwarka Sec 3 · New Delhi</span>
                      <span className="font-mono text-[#1E488F] font-semibold shrink-0">PREVIEW</span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute -bottom-1.5 left-4 w-3 h-3 rotate-45 bg-[#F5DFCE] border-r border-b border-[#101D36]/20"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#C5D2E6]">
          <span>&copy; {new Date().getFullYear()} BOLD LINES. All rights reserved.</span>
          <span>Dwarka Sector 3, New Delhi · Architecture · Interior Design · Turnkey Execution</span>
        </div>
      </div>
    </footer>
  );
}
