export function ListRow({ title, subtitle, leading, columns, selected, expanded, header, dark = true, clamp = 2, onClick, children, style }) {
  const [h, setH] = React.useState(false);
  const grid = 'minmax(0, 1fr)' + (columns ? ' ' + columns : '');
  const dim = selected ? 'var(--text-on-brand)' : dark ? 'var(--navy-text-muted)' : 'var(--text-muted)';
  if (header) {
    return (
      <div aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: grid, gap: 12, alignItems: 'center', height: 26, padding: '0 10px',
        fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: dim, ...style }}>
        <span>{title}</span>{children}
      </div>
    );
  }
  const bg = selected ? 'var(--fill-brand)'
    : dark ? (h ? 'var(--surface-dark-tile)' : 'var(--surface-dark-raised)')
    : (h ? 'var(--ink-100)' : 'var(--surface-sunken)');
  const act = onClick ? { role: 'button', tabIndex: 0, onClick, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(e); } } } : {};
  return (
    <div {...act} aria-current={selected && expanded === undefined ? 'true' : undefined} aria-expanded={expanded === undefined ? undefined : !!expanded}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: 'grid', gridTemplateColumns: grid, gap: 12, alignItems: 'center', minHeight: 'var(--row-h)', boxSizing: 'border-box',
        padding: '4px 10px', marginTop: 'var(--row-gap)', borderRadius: 'var(--radius-row)', background: bg,
        color: selected ? 'var(--text-on-brand)' : dark ? 'var(--navy-text)' : 'var(--ink-900)', cursor: onClick ? 'pointer' : 'default',
        fontFamily: 'var(--font-sans)', fontSize: 13, transition: 'background var(--dur-fast) var(--ease-out)', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        {leading}
        <span style={{ minWidth: 0 }}>
          <span style={{ display: '-webkit-box', WebkitLineClamp: clamp, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontWeight: 600, lineHeight: 1.3 }}>{title}</span>
          {subtitle && <span style={{ display: 'block', fontSize: 11.5, lineHeight: 1.3, color: dim, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{subtitle}</span>}
        </span>
      </div>
      {children}
    </div>
  );
}
