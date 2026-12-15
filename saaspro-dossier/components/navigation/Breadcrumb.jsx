export function Breadcrumb({ items = [], style }) {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-sans)', fontSize: 12.5, ...style }}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        const label = typeof it === 'string' ? it : it.label;
        return (
          <React.Fragment key={i}>
            <a href={typeof it === 'object' ? it.href : undefined}
              style={{ color: last ? 'var(--ink-800)' : 'var(--text-muted)', fontWeight: last ? 700 : 500,
                textDecoration: 'none', cursor: last ? 'default' : 'pointer' }}>{label}</a>
            {!last && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--ink-300)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
