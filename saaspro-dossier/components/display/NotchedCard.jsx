export function NotchedCard({ tabs = [], value, defaultValue, onChange, title, action, notchX = 240, notchBg = 'var(--surface-page)', dark = true, padding = 18, children, style }) {
  const keyOf = t => (typeof t === 'string' ? t : t.value || t.label);
  const [internal, setInternal] = React.useState(defaultValue !== undefined ? defaultValue : tabs[0] && keyOf(tabs[0]));
  const current = value !== undefined ? value : internal;
  const pick = k => { if (value === undefined) setInternal(k); onChange && onChange(k); };
  const R = 22;
  const corner = left => ({ position: 'absolute', top: 0, left: left ? -R : 'auto', right: left ? 'auto' : -R, width: R, height: R,
    background: 'radial-gradient(circle at ' + (left ? '0' : '100%') + ' 100%, transparent ' + (R - 0.5) + 'px, ' + notchBg + ' ' + R + 'px)' });
  return (
    <section style={{ position: 'relative', background: dark ? 'var(--fill-navy)' : 'var(--surface-card)', borderRadius: 'var(--radius-card)', padding,
      border: dark ? '1px solid var(--navy-line)' : '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-md)',
      fontFamily: 'var(--font-sans)', color: dark ? 'var(--navy-text)' : 'var(--text-body)', ...style }}>
      {tabs.length > 0 && (
        <div role="tablist" style={{ position: 'absolute', top: -1, left: notchX, display: 'flex', gap: 6, padding: '2px 10px 10px',
          background: notchBg, borderRadius: '0 0 var(--radius-notch) var(--radius-notch)' }}>
          <span aria-hidden="true" style={corner(true)} />
          <span aria-hidden="true" style={corner(false)} />
          {tabs.map(t => {
            const o = typeof t === 'string' ? { label: t } : t;
            const k = keyOf(t);
            const on = k === current;
            return (
              <button key={k} role="tab" aria-selected={on} onClick={() => pick(k)}
                style={{ height: 36, padding: o.count != null ? '0 8px 0 16px' : '0 16px', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                  display: 'inline-flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap',
                  background: on ? 'var(--fill-brand)' : 'var(--surface-card)', color: on ? 'var(--text-on-brand)' : 'var(--ink-700)',
                  border: '1px solid ' + (on ? 'transparent' : 'var(--border-default)'),
                  fontFamily: 'inherit', fontSize: 13, fontWeight: 600,
                  transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)' }}>
                {o.icon}{o.label}
                {o.count != null && <span style={{ minWidth: 22, height: 22, padding: '0 6px', borderRadius: 'var(--radius-pill)', boxSizing: 'border-box',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700,
                  background: on ? 'var(--text-on-brand)' : 'var(--ink-100)', color: on ? 'var(--text-on-brand-chip)' : 'var(--ink-700)' }}>{o.count}</span>}
              </button>
            );
          })}
        </div>
      )}
      <div style={{ minHeight: 48, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '0 8px' }}>
        <span className="sp-title" style={{ fontFamily: 'var(--font-title)', fontSize: 'calc(15px * var(--title-scale))', fontWeight: 700, textTransform: 'var(--title-case)', letterSpacing: 'var(--title-tracking)', color: dark ? '#fff' : 'var(--ink-900)' }}>{title}</span>
        {action}
      </div>
      {children}
    </section>
  );
}
