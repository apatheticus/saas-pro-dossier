export function SegmentBar({ label, value, date, bare, percent = 0, note, dark, height = 10, children, style }) {
  const [m, setM] = React.useState(false);
  React.useEffect(() => { const r = requestAnimationFrame(() => setM(true)); return () => cancelAnimationFrame(r); }, []);
  const pct = Math.max(0, Math.min(100, percent));
  const dim = dark ? 'var(--navy-text-muted)' : 'var(--text-muted)';
  if (bare) {
    return (
      <div role="img" aria-label={label + ': ' + (value != null ? value : Math.round(pct) + '%')}
        style={{ flex: 1, minWidth: 0, height, borderRadius: 'var(--radius-pill)', overflow: 'hidden', background: dark ? 'var(--track-dark)' : 'var(--track-light)', ...style }}>
        <div style={{ height: '100%', width: (m ? pct : 0) + '%', minWidth: pct > 0 ? height : 0, borderRadius: 'var(--radius-pill)',
          background: dark ? 'var(--stripe-brand-dark)' : 'var(--stripe-brand)', transition: 'width var(--dur-slow) var(--ease-out)' }} />
      </div>
    );
  }
  return (
    <div style={{ minWidth: 0, fontFamily: 'var(--font-sans)', ...style }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 12, fontWeight: 600, color: dim }}>
        <span>{label}</span>
        {value != null && <span style={{ fontFamily: date ? 'inherit' : 'var(--font-mono)', fontSize: date ? 12 : 11.5, fontVariantNumeric: 'tabular-nums', color: dark ? '#fff' : 'var(--ink-900)' }}>{value}</span>}
      </div>
      <div role="img" aria-label={label + ': ' + (value != null ? value : Math.round(pct) + '%')}
        style={{ height, margin: '8px 0', borderRadius: 'var(--radius-pill)', overflow: 'hidden', background: dark ? 'var(--track-dark)' : 'var(--track-light)' }}>
        <div style={{ height: '100%', width: (m ? pct : 0) + '%', minWidth: pct > 0 ? height : 0, borderRadius: 'var(--radius-pill)',
          background: dark ? 'var(--stripe-brand-dark)' : 'var(--stripe-brand)', transition: 'width var(--dur-slow) var(--ease-out)' }} />
      </div>
      {note && <div style={{ fontSize: 12, color: dim }}>{note}</div>}
      {children}
    </div>
  );
}
