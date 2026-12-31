import React from 'react';
import { SocialLink, sanitizeSafeUrl } from '../data/studioData';

/**
 * Kept as a clean no-op placeholder so existing imports remain valid while
 * the official BOLD LINES raster lockup PNG assets render everywhere.
 */
export function BoldLinesLogoDefs() {
  return null;
}

interface BoldLinesLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function BoldLinesLogo({
  variant = 'light',
  className = 'h-8 sm:h-9 w-auto',
}: BoldLinesLogoProps) {
  const src =
    variant === 'dark'
      ? '/assets/bold-lines-logo-dark.png'
      : '/assets/bold-lines-logo-light.png';
  return (
    <img
      src={src}
      alt="BOLD LINES"
      width={1346}
      height={297}
      decoding="async"
      draggable={false}
      className={`shrink-0 object-contain select-none ${className}`}
    />
  );
}

export function BoldPatternStrip({ heightClass = 'h-3', dark = false }: { heightClass?: string; dark?: boolean }) {
  if (dark) {
    return (
      <div className={`bl-bold-pattern-bar ${heightClass} gap-0`} aria-hidden="true">
        <span className="bg-[#23437D]" />
        <span className="bg-[#15284A]" />
        <span className="bg-[#275197]" />
        <span className="bg-[#C8AE86]" />
        <span className="bg-[#11203B]" />
        <span className="bg-[#244B8E]" />
        <span className="bg-[#E5D7C1]" />
        <span className="bg-[#142544]" />
        <span className="bg-[#275197]" />
        <span className="bg-[#C8AE86]" />
        <span className="bg-[#11203B]" />
      </div>
    );
  }
  return (
    <div className={`bl-bold-pattern-bar ${heightClass}`} aria-hidden="true">
      <span className="bg-[#101D36]" />
      <span className="bg-[#1E488F]" />
      <span className="bg-[#DEC8A8]" />
      <span className="bg-[#2B5B9E]" />
      <span className="bg-[#F6F2EA]" />
      <span className="bg-[#101D36]" />
      <span className="bg-[#1E488F]" />
      <span className="bg-[#DEC8A8]" />
      <span className="bg-[#101D36]" />
      <span className="bg-[#2B5B9E]" />
      <span className="bg-[#101D36]" />
    </div>
  );
}

export function SocialPlatformIcon({ platform, size = 13 }: { platform: string; size?: number }) {
  const p = String(platform || '').toLowerCase();
  if (p.includes('instagram')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (p.includes('youtube')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="14" rx="3" />
        <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (p.includes('facebook')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M14 9h3V5h-3c-2.2 0-4 1.8-4 4v3H7v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1z" />
      </svg>
    );
  }
  if (p.includes('linkedin')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="8" y1="11" x2="8" y2="16" />
        <line x1="8" y1="8" x2="8" y2="8.01" />
        <path d="M12 16v-3a2 2 0 0 1 4 0v3" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M14 5h5v5" />
      <path d="M10 14L19 5" />
      <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function ProjectSocialLinks({
  socialLinks,
  compact = false,
}: {
  socialLinks: SocialLink[];
  compact?: boolean;
}) {
  const links = (Array.isArray(socialLinks) ? socialLinks : [])
    .map((item) => ({
      platform: String(item?.platform || 'Video').trim(),
      url: sanitizeSafeUrl(item?.url),
      label: String(item?.label || item?.platform || 'Open link').trim(),
    }))
    .filter((item) => Boolean(item.url) && !item.platform.toLowerCase().includes('linkedin'));

  if (!links.length) return null;
  const btnSize = compact ? 'w-9 h-9' : 'w-10 h-10';
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Social and walkthrough links">
      {links.map((item) => (
        <a
          key={item.platform + item.url}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className={`${btnSize} inline-flex items-center justify-center rounded-lg border border-charcoal/20 bg-white text-charcoal hover:border-walnut hover:bg-walnut hover:text-alabaster transition-colors shrink-0`}
        >
          <SocialPlatformIcon platform={item.platform} />
        </a>
      ))}
    </div>
  );
}
