export function StatCard({ label, value, delta, deltaLabel = 'vs last month', color = 'brand', icon, children, style }) {
  const up = typeof delta === 'number' ? delta >= 0 : String(delta || '').startsWith('+') || !String(delta || '').startsWith('-');
  return (
    <div className="sp-card" style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-card)', padding: 20,
      border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)',
      fontFamily: 'var(--font-sans)', display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'var(--font-label)', fontSize: 'calc(13px * var(--label-scale))', fontWeight: 600, textTransform: 'var(--label-case)', letterSpacing: 'var(--label-tracking)', color: 'var(--ink-500)' }}>{label}</span>
        {icon}
      </div>
      <span style={{ fontFamily: 'var(--font-number)', fontSize: 30, fontWeight: 'var(--number-weight)', letterSpacing: 'var(--number-tracking)', color: 'var(--ink-900)', lineHeight: 1.1 }}>{value}</span>
      {delta !== undefined && (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12 }}>
          <span style={{ color: up ? 'var(--success-text)' : 'var(--danger-text)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: up ? 'none' : 'rotate(180deg)' }}><polyline points="18 15 12 9 6 15"/></svg>
            {typeof delta === 'number' ? (up ? '+' : '') + delta + '%' : delta}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>{deltaLabel}</span>
        </span>
      )}
      {children}
    </div>
  );
}
