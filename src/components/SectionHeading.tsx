import type { ReactNode } from 'react';

type Props = { eyebrow: string; title: ReactNode; intro?: ReactNode; split?: boolean; id?: string };

export function SectionHeading({ eyebrow, title, intro, split, id }: Props) {
  return (
    <header className={`section-head ${split ? 'section-head--split' : ''}`}>
      <span className="eyebrow reveal">{eyebrow}</span>
      <h2 id={id} className="reveal" style={{ ['--delay' as string]: '80ms' }}>
        {title}
      </h2>
      {intro && (
        <p className="reveal" style={{ ['--delay' as string]: '160ms' }}>
          {intro}
        </p>
      )}
    </header>
  );
}
