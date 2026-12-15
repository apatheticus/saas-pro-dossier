export function ProgressRing({ value = 0, max = 100, size = 84, stroke = 9, color = 'var(--brand-500)', track = 'var(--ink-100)', label, children, style }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(1, value / max);
  const [m, setM] = React.useState(false);
  React.useEffect(() => { const r = requestAnimationFrame(() => setM(true)); return () => cancelAnimationFrame(r); }, []);
  const shown = m ? pct : 0;
  return (
    <div style={{ position: 'relative', width: size, height: size, fontFamily: 'var(--font-sans)', ...style }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={circ}
          strokeDashoffset={circ * (1 - shown)}
          style={{ transition: 'stroke-dashoffset var(--dur-hero) var(--ease-out)' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {children || <>
          <span style={{ fontSize: size * 0.21, fontWeight: 800, color: 'var(--ink-900)', letterSpacing: '-0.02em' }}>{Math.round(pct * 100)}%</span>
          {label && <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</span>}
        </>}
      </div>
    </div>
  );
}
