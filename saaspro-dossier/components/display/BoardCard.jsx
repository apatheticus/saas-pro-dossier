export function BoardCard({ title, meta, footer, children, style }) {
  return (
    <article style={{ display: 'flex', flexDirection: 'column', gap: 7, minWidth: 0, padding: 10, borderRadius: 'min(12px, var(--radius-max))',
      background: 'var(--surface-dark-tile)', color: '#fff', fontFamily: 'var(--font-sans)', ...style }}>
      <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{title}</div>
      {meta && <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 8px', minHeight: 20, fontSize: 12, color: 'var(--navy-text-muted)' }}>{meta}</div>}
      {children}
      {footer && <div style={{ display: 'flex', gap: 6, minWidth: 0 }}>{footer}</div>}
    </article>
  );
}
