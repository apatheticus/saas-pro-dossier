export function Stat({ label, overline, value, unit, suffix, delta, deltaLabel = 'vs last month', good, size = 32, dark, inline, style }) {
  const dim = dark ? 'var(--navy-text-muted)' : 'var(--text-muted)';
  const up = typeof delta === 'number' ? delta >= 0 : !String(delta || '').startsWith('-');
  const ok = good !== undefined ? good : up;
  const tone = dark ? (ok ? 'var(--accent-green)' : 'var(--accent-coral)') : (ok ? 'var(--success-text)' : 'var(--danger-text)');
  const small = { fontSize: '0.58em', fontWeight: 500, letterSpacing: 0, color: dim };
  const change = delta !== undefined && (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: inline ? 0 : 6, fontSize: 12, color: dim, whiteSpace: 'nowrap' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontWeight: 700, color: tone }}>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: up ? 'none' : 'rotate(180deg)' }}><polyline points="18 15 12 9 6 15"/></svg>
        {typeof delta === 'number' ? (up ? '+' : '') + delta + '%' : delta}
      </span>
      {deltaLabel && <span>{deltaLabel}</span>}
    </div>
  );
  return (
    <div style={{ minWidth: 0, fontFamily: 'var(--font-sans)', ...style }}>
      {label && <div style={overline
        ? { fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: dim }
        : { fontFamily: 'var(--font-label)', fontSize: 'calc(13px * var(--label-scale))', fontWeight: 600, textTransform: 'var(--label-case)', letterSpacing: 'var(--label-tracking)', color: dim }}>{label}</div>}
      <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '4px 12px', marginTop: label ? 6 : 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', fontFamily: 'var(--font-number)', fontSize: size, fontWeight: 'var(--number-weight)', lineHeight: 1.1, letterSpacing: 'var(--number-tracking)',
          fontVariantNumeric: 'tabular-nums', color: dark ? '#fff' : 'var(--ink-900)' }}>
          {unit && <span style={{ ...small, marginRight: 3 }}>{unit}</span>}
          {value}
          {suffix && <span style={{ ...small, marginLeft: 7 }}>{suffix}</span>}
        </div>
        {inline && change}
      </div>
      {!inline && change}
    </div>
  );
}
