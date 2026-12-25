import type { ComponentProps } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

const looks = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  outline: 'border border-control-line bg-surface text-foreground hover:bg-subtle',
  /** On dark panels. */
  accent: 'bg-accent text-ink hover:bg-on-ink',
  inkOutline: 'border border-on-ink/50 text-on-ink hover:bg-on-ink/10',
};
const sizes = { sm: 'h-control-sm px-3 text-sm', md: 'h-control px-4 text-sm', lg: 'h-control-lg px-6 text-base' };

interface ButtonLinkProps extends Omit<ComponentProps<'a'>, 'href'> {
  /** With `/` at the start: a page of this site. */
  to: string;
  look?: keyof typeof looks;
  size?: keyof typeof sizes;
}

/** A link that looks like a button. */
export function ButtonLink({ to, look = 'primary', size = 'md', className, children, ...rest }: ButtonLinkProps) {
  const style = cn('inline-flex shrink-0 items-center justify-center rounded-md font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2', look === 'accent' || look === 'inkOutline' ? 'focus-visible:outline-on-ink' : 'focus-visible:outline-focus', looks[look], sizes[size], className);
  return to.startsWith('/') ? <Link to={to} className={style} {...rest}>{children}</Link> : <a href={to} className={style} {...rest}>{children}</a>;
}
