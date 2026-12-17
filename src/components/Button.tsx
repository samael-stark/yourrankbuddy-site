import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

type Props = {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'dark' | 'ghost';
  size?: 'md' | 'sm';
  icon?: boolean;
  external?: boolean;
  className?: string;
};

/** Pill button. Internal routes use the router; external links open in a new tab. */
export function Button({ to, children, variant = 'primary', size = 'md', icon = true, external, className = '' }: Props) {
  const cls = `btn btn--${variant} ${size === 'sm' ? 'btn--sm' : ''} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight aria-hidden="true" />}
    </>
  );
  if (external || to.startsWith('mailto:') || to.startsWith('http')) {
    return (
      <a className={cls} href={to} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link className={cls} to={to}>
      {inner}
    </Link>
  );
}
