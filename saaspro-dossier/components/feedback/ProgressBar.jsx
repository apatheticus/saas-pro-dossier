export function ProgressBar({ value = 0, max = 100, label, showValue = true, color = 'brand', height = 8, style }) {
  const fills = { brand: 'var(--fill-brand)', green: 'var(--fill-green)', coral: 'var(--fill-coral)', orange: 'var(--fill-orange)', purple: 'var(--fill-purple)' };
  const pct = Math.min(100, (value / max) * 100);
  const [m, setM] = React.useState(false);
  React.useEffect(() => { const r = requestAnimationFrame(() => setM(true)); return () => cancelAnimationFrame(r); }, []);
  const shown = m ? pct : 0;
  return (
    <div style={{ fontFamily: 'var(--font-sans)', ...style }}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
          {label && <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-600)' }}>{label}</span>}
          {showValue && <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-800)', fontFamily: 'var(--font-mono)' }}>{Math.round(pct)}%</span>}
        </div>
      )}
      <div role="progressbar" aria-valuenow={value} aria-valuemax={max}
        style={{ height, borderRadius: 'var(--radius-pill)', background: 'var(--ink-100)', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: shown + '%', borderRadius: 'var(--radius-pill)',
          background: fills[color] || fills.brand,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4)',
          transition: 'width var(--dur-slow) var(--ease-out)' }} />
      </div>
    </div>
  );
}
