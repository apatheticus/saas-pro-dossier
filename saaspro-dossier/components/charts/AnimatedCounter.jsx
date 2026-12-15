export function AnimatedCounter({ value = 0, duration, prefix = '', suffix = '', decimals = 0, style }) {
  // Under prefers-reduced-motion the number never counts: it starts at its value and jumps to a new one.
  const still = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [display, setDisplay] = React.useState(() => (still() ? value : 0));
  React.useEffect(() => {
    if (still()) { setDisplay(value); return; }
    const tok = getComputedStyle(document.documentElement).getPropertyValue('--dur-hero').trim();
    const ms = duration != null ? duration : (parseFloat(tok) * (/ms$/.test(tok) ? 1 : 1000) || 1600);
    let raf, start;
    const from = display;
    const step = ts => {
      if (!start) start = ts;
      const t = Math.min(1, (ts - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (value - from) * eased);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  const formatted = display.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums', ...style }}>
      {prefix}{formatted}{suffix}
    </span>
  );
}
