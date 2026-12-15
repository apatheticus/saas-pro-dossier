export function Sidebar({ items = [], active, onSelect, footer, width = 232, style }) {
  return (
    <nav style={{ width, padding: 14, display: 'flex', flexDirection: 'column', gap: 4,
      background: 'rgba(var(--glass-rgb),0.72)', backdropFilter: 'blur(18px)',
      borderRight: '1px solid var(--border-subtle)', fontFamily: 'var(--font-sans)',
      minHeight: '100%', boxSizing: 'border-box', ...style }}>
      {items.map(it => {
        const isActive = active === it.label;
        return (
          <button key={it.label} onClick={() => onSelect && onSelect(it.label)}
            style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', height: 42, padding: '0 13px',
              borderRadius: 'min(12px, var(--radius-max))', border: 'none', cursor: 'pointer', textAlign: 'left',
              background: isActive ? 'var(--fill-brand)' : 'transparent',
              color: isActive ? 'var(--text-on-brand)' : 'var(--ink-500)',
              fontSize: 13, fontWeight: 600, fontFamily: 'inherit',
              boxShadow: isActive ? 'var(--glow-brand)' : 'none',
              transition: 'all var(--dur-fast) var(--ease-out)' }}
            onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--ink-050)'; }}
            onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}>
            <span style={{ display: 'flex', width: 18, justifyContent: 'center' }}>{it.icon}</span>
            {it.label}
            {it.badge != null && <span style={{ marginLeft: 'auto', minWidth: 18, height: 18, padding: '0 5px', borderRadius: 'var(--radius-pill)',
              background: isActive ? 'rgba(255,255,255,0.25)' : 'var(--brand-100)',
              color: isActive ? 'var(--text-on-brand)' : 'var(--brand-600)',
              fontSize: 10, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{it.badge}</span>}
          </button>
        );
      })}
      {footer && <div style={{ marginTop: 'auto' }}>{footer}</div>}
    </nav>
  );
}
