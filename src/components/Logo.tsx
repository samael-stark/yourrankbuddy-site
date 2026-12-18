type MarkProps = { variant?: 'dark' | 'light'; className?: string; title?: string };

/**
 * The YourRankBuddy mark: a Y whose right arm becomes a mustard arrow climbing up and to the right.
 * dark = charcoal tile (for ivory backgrounds) · light = ivory tile (for charcoal backgrounds)
 */
export function LogoMark({ variant = 'dark', className = 'logo__mark', title }: MarkProps) {
  const tile = variant === 'dark' ? '#252525' : '#F6F1E7';
  const ink = variant === 'dark' ? '#F6F1E7' : '#252525';
  return (
    <svg className={className} viewBox="0 0 48 48" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <rect width="48" height="48" rx="13" fill={tile} />
      <path d="M14 13.6 23.7 25.6V36.4" fill="none" stroke={ink} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23.7 25.6 33.46 13.88" fill="none" stroke="#D6A943" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M38.2 8.2 30.16 11.13 36.76 16.63Z" fill="#D6A943" stroke="#D6A943" strokeWidth="0.8" strokeLinejoin="round" />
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
