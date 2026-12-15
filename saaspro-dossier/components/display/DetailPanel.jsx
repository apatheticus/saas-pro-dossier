export function DetailPanel({ overline, title, meta, footer, sticky, children, style }) {
  const stick = sticky !== undefined && sticky !== false;
  return (
    <article style={{ background: 'var(--surface-dark-raised)', color: '#fff', borderRadius: 'var(--radius-lg)', padding: 20,
      display: 'flex', flexDirection: 'column', gap: 14, fontFamily: 'var(--font-sans)',
      position: stick ? 'sticky' : 'static', top: typeof sticky === 'number' ? sticky : 84, alignSelf: 'start', ...style }}>
      {(overline || title || meta) && (
        <header style={{ padding: '2px 6px 0' }}>
          {overline && <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--navy-text-muted)' }}>{overline}</div>}
          {title && <div style={{ marginTop: overline ? 6 : 0, fontSize: 18, fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.01em' }}>{title}</div>}
          {meta && <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 10, fontSize: 12.5, color: 'var(--navy-text-muted)' }}>{meta}</div>}
        </header>
      )}
      {children}
      {footer && <footer style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '10px 10px 10px 18px',
        borderRadius: 'var(--radius-md)', background: 'rgba(23,22,19,0.34)', fontSize: 12, color: 'var(--navy-text-muted)' }}>{footer}</footer>}
    </article>
  );
}
