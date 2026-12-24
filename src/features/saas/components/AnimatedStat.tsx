import { useEffect, useRef, useState } from 'react';

interface AnimatedStatProps {
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
  detail: string;
}

/** Counts up smoothly once the metric enters the viewport. */
export function AnimatedStat({ target, suffix = '', prefix = '', label, detail }: AnimatedStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(target);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || animatedRef.current) return;
        animatedRef.current = true;
        observer.disconnect();
        const duration = 850;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="rounded-md border border-line bg-surface p-5">
      <p className="text-3xl font-extrabold tracking-tight text-foreground tabular-nums sm:text-4xl">
        {prefix}
        {value.toLocaleString('en-IN')}
        {suffix}
      </p>
      <p className="mt-1.5 text-sm font-semibold text-foreground">{label}</p>
      <p className="mt-0.5 text-xs text-muted">{detail}</p>
    </div>
  );
}
