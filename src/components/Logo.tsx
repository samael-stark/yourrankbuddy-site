type MarkProps = { variant?: 'dark' | 'light'; className?: string; title?: string };

/**
 * The YourRankBuddy mark: a Y whose right arm climbs to a mustard "rank #1" point.
 * dark = charcoal tile (for ivory backgrounds) · light = ivory tile (for charcoal backgrounds)
 */
export function LogoMark({ variant = 'dark', className = 'logo__mark', title }: MarkProps) {
  const tile = variant === 'dark' ? '#252525' : '#F6F1E7';
  const ink = variant === 'dark' ? '#F6F1E7' : '#252525';
  return (
    <svg className={className} viewBox="0 0 48 48" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <rect width="48" height="48" rx="13" fill={tile} />
      <path d="M14 13.5 24 25.5V36" fill="none" stroke={ink} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 25.5 33.2 14.6" fill="none" stroke="#D6A943" strokeWidth="4.6" strokeLinecap="round" />
      <circle cx="35.4" cy="11.9" r="3.5" fill="#D6A943" />
    </svg>
  );
}

export function Logo({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  return (
    <span className={`logo ${variant === 'light' ? 'logo--light' : ''}`}>
      <LogoMark variant={variant === 'light' ? 'light' : 'dark'} />
      <span className="logo__word">
        your<b>rank</b>buddy
      </span>
    </span>
  );
}
