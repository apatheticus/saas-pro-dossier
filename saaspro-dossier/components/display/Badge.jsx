export function Badge({ status = 'neutral', dot, children, style }) {
  const map = {
    success: { bg: 'var(--success-soft)', fg: 'var(--success-text)' },
    warning: { bg: 'var(--warning-soft)', fg: 'var(--warning-text)' },
    danger: { bg: 'var(--danger-soft)', fg: 'var(--danger-text)' },
    info: { bg: 'var(--info-soft)', fg: 'var(--info-text)' },
    brand: { bg: 'var(--brand-100)', fg: 'var(--brand-600)' },
    neutral: { bg: 'var(--ink-100)', fg: 'var(--ink-600)' },
  };
  const c = map[status] || map.neutral;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px',
      borderRadius: 'min(6px, var(--radius-max))', background: c.bg, color: c.fg,
      fontFamily: 'var(--font-badge)', fontSize: 11, fontWeight: 700, letterSpacing: 'var(--badge-tracking)', textTransform: 'var(--badge-case)', ...style }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 'var(--radius-round)', background: 'currentColor' }} />}
      {children}
    </span>
  );
}
