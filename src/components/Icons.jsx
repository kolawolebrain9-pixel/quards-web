/**
 * Lightweight inline SVG icon library and custom QUARDS brand graphics.
 * Keeps the bundle dependency-free (no external icon package needed).
 * All SVGs set `aria-hidden="true"` because parent links/buttons provide the accessible label.
 */
import { useId } from 'react';

/* --- Standard UI Stroke Icons --- */

export function IconArrowRight({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function IconArrowUpRight({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function IconMenu({ size = 19 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" x2="20" y1="7" y2="7" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="17" y2="17" />
    </svg>
  );
}

export function IconClose({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function IconCheck({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function IconCopy({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export function IconSend({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

export function IconMail({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function IconSun({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

export function IconMoon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

/* --- Chiseled Silver & Obsidian QUARDS Playing-Card Suits --- */
/* Each suit layers a diagonal metallic linearGradient, a dark inset facet, and a bright core highlight. */
export function SuitSpade({ size = 24 }) {
  const gradId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#d6d3cb" />
          <stop offset="100%" stopColor="#575652" />
        </linearGradient>
      </defs>
      <path d="M24 3L41 21.5L36.5 32.5L26.2 31.2L29.5 43H18.5L21.8 31.2L11.5 32.5L7 21.5L24 3Z" fill={`url(#${gradId})`} />
      <path d="M24 10.5L34.2 21.8L31.4 27.8L24 26.2L16.6 27.8L13.8 21.8L24 10.5Z" fill="#08080a" stroke="#e5e3dc" strokeWidth="0.9" strokeOpacity="0.65" />
      <path d="M24 13.5L26.5 21.8L24 24.5L21.5 21.8L24 13.5Z" fill="#f2f1ed" />
    </svg>
  );
}

export function SuitHeart({ size = 24 }) {
  const gradId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#d6d3cb" />
          <stop offset="100%" stopColor="#575652" />
        </linearGradient>
      </defs>
      <path d="M24 43L6.5 23.5L10.5 11.5L19.5 8.5L24 14.5L28.5 8.5L37.5 11.5L41.5 23.5L24 43Z" fill={`url(#${gradId})`} />
      <path d="M24 35.5L12.8 22.8L15.3 15.6L20.4 14.2L24 19L27.6 14.2L32.7 15.6L35.2 22.8L24 35.5Z" fill="#08080a" stroke="#e5e3dc" strokeWidth="0.9" strokeOpacity="0.65" />
      <path d="M24 22.5L28.2 21L24 29.5L19.8 21L24 22.5Z" fill="#f2f1ed" />
    </svg>
  );
}

export function SuitClub({ size = 24 }) {
  const gradId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#d6d3cb" />
          <stop offset="100%" stopColor="#575652" />
        </linearGradient>
      </defs>
      <path d="M24 4L31.5 10.5L28.5 19.5H19.5L16.5 10.5L24 4Z" fill={`url(#${gradId})`} />
      <path d="M12.5 17.5L21 22.5L18 32L8 30.5L6.5 22L12.5 17.5Z" fill={`url(#${gradId})`} />
      <path d="M35.5 17.5L41.5 22L40 30.5L30 32L27 22.5L35.5 17.5Z" fill={`url(#${gradId})`} />
      <path d="M21.8 29H26.2L30 43H18L21.8 29Z" fill={`url(#${gradId})`} />
      <polygon points="24,18.5 28.8,24 24,29.5 19.2,24" fill="#08080a" stroke="#e5e3dc" strokeWidth="1" />
      <polygon points="24,21.4 26.2,24 24,26.6 21.8,24" fill="#f2f1ed" />
    </svg>
  );
}

export function SuitDiamond({ size = 24 }) {
  const gradId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#d6d3cb" />
          <stop offset="100%" stopColor="#575652" />
        </linearGradient>
      </defs>
      <path d="M24 3L41 24L24 45L7 24L24 3Z" fill={`url(#${gradId})`} />
      <path d="M24 3L41 24L24 24Z" fill="#ffffff" fillOpacity="0.28" />
      <path d="M24 45L7 24L24 24Z" fill="#050507" fillOpacity="0.28" />
      <path d="M24 12.5L33.2 24L24 35.5L14.8 24L24 12.5Z" fill="#08080a" stroke="#e5e3dc" strokeWidth="0.95" strokeOpacity="0.72" />
      <path d="M24 18.2L28.6 24L24 29.8L19.4 24L24 18.2Z" fill="#f2f1ed" />
    </svg>
  );
}

/**
 * Renders the matching playing-card suit SVG for a given suit identifier
 * ('heart' | 'spade' | 'club' | 'diamond'), defaulting to SuitDiamond.
 */
export function SuitIcon({ suit, size = 22 }) {
  switch (suit) {
    case 'heart':
      return <SuitHeart size={size} />;
    case 'spade':
      return <SuitSpade size={size} />;
    case 'club':
      return <SuitClub size={size} />;
    case 'diamond':
    default:
      return <SuitDiamond size={size} />;
  }
}

/**
 * Renders the QUARDS brushed-titanium emblem image with proportional corner rounding.
 */
export function QuardsMark({ size = 34 }) {
  return (
    <picture style={{ display: 'block', lineHeight: 0 }}>
      <source srcSet="/brand/quards-mark-96.webp" type="image/webp" />
      <img
        src="/brand/quards-monolith.png"
        alt="QUARDS brushed titanium four-quarter Q brand mark"
        width={size}
        height={size}
        loading="eager"
        decoding="sync"
        style={{
          display: 'block',
          objectFit: 'cover',
          borderRadius: Math.round(size * 0.2),
          border: '1px solid rgba(242, 241, 237, 0.14)',
        }}
      />
    </picture>
  );
}
