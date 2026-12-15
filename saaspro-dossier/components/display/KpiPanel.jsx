export function KpiPanel({ items = [], columns, dark, valueSize = 32, padding = 22, children, style }) {
  const cols = columns || items.length || 1;
  const fg = dark ? '#fff' : 'var(--ink-900)';
  const dim = dark ? 'var(--navy-text-muted)' : 'var(--text-muted)';
  const line = dark ? 'var(--navy-line)' : 'var(--border-subtle)';
  const tones = {
    success: dark ? 'var(--accent-green)' : 'var(--success-text)',
    warning: dark ? 'var(--warning)' : 'var(--warning-text)',
    danger: dark ? 'var(--accent-coral)' : 'var(--danger-text)',
  };
  const softs = {
    brand: ['var(--brand-100)', 'var(--brand-600)'], green: ['var(--accent-green-soft)', 'var(--success-text)'],
    orange: ['var(--accent-orange-soft)', 'var(--warning-text)'], purple: ['var(--accent-purple-soft)', 'var(--accent-purple)'],
    coral: ['var(--accent-coral-soft)', 'var(--danger-text)'], neutral: ['var(--ink-100)', 'var(--ink-600)'],
  };
  return (
    <section className={dark ? undefined : 'sp-card'} style={{ background: dark ? 'var(--fill-navy)' : 'var(--surface-card)', borderRadius: 'var(--radius-card)',
      padding: padding + 'px ' + (padding + 2) + 'px', border: '1px solid ' + line, boxShadow: 'var(--shadow-md)',
      fontFamily: 'var(--font-sans)', color: dark ? 'var(--navy-text)' : 'var(--text-body)', ...style }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(' + cols + ', minmax(0, 1fr))', gap: '22px 20px' }}>
        {items.map((it, i) => {
          const soft = softs[it.color] || softs.brand;
          const up = typeof it.delta === 'number' ? it.delta >= 0 : !String(it.delta || '').startsWith('-');
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              {it.icon && <span style={{ width: 28, height: 28, borderRadius: 'min(9px, var(--radius-max))', marginBottom: 10, display: 'inline-flex', alignItems: 'center',
                justifyContent: 'center', background: soft[0], color: soft[1] }}>{it.icon}</span>}
              <div style={{ flex: 1, fontFamily: 'var(--font-label)', fontSize: 'calc(13px * var(--label-scale))', fontWeight: 600, textTransform: 'var(--label-case)', letterSpacing: 'var(--label-tracking)', color: dim }}>{it.label}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 6, fontFamily: 'var(--font-number)', fontSize: valueSize, fontWeight: 'var(--number-weight)', lineHeight: 1.1,
                letterSpacing: 'var(--number-tracking)', fontVariantNumeric: 'tabular-nums', color: fg }}>
                {it.unit && <span style={{ fontSize: '0.58em', fontWeight: 500, letterSpacing: 0, color: dim, marginRight: 3 }}>{it.unit}</span>}
                {it.value}
                {it.suffix && <span style={{ fontSize: '0.58em', fontWeight: 500, letterSpacing: 0, color: dim, marginLeft: 7 }}>{it.suffix}</span>}
              </div>
              {it.delta !== undefined && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 6, fontSize: 12, color: dim }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontWeight: 700, color: up ? tones.success : tones.danger }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: up ? 'none' : 'rotate(180deg)' }}><polyline points="18 15 12 9 6 15"/></svg>
                    {typeof it.delta === 'number' ? (up ? '+' : '') + it.delta + '%' : it.delta}
                  </span>
                  <span>{it.deltaLabel || 'vs last month'}</span>
                </div>
              )}
              {it.sub && <div style={{ marginTop: 6, fontSize: 12, fontWeight: it.tone ? 600 : 400, color: tones[it.tone] || dim }}>{it.sub}</div>}
            </div>
          );
        })}
      </div>
      {children && <div style={{ marginTop: 22, paddingTop: 16, borderTop: '1px solid ' + line }}>{children}</div>}
    </section>
  );
}
