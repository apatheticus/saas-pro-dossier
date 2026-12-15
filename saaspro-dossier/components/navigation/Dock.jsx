export function Dock({ items = [], active, onSelect, style }) {
  const fills = ['var(--fill-brand)', 'var(--fill-purple)', 'var(--fill-navy)', 'var(--fill-orange)', 'var(--fill-green)', 'var(--fill-coral)'];
  const inks = ['var(--text-on-brand)', 'var(--text-on-purple)', '#fff', 'var(--text-on-orange)', 'var(--text-on-green)', 'var(--text-on-coral)'];
  return (
    <div style={{ display: 'inline-flex', gap: 14, padding: '12px 16px',
      background: 'rgba(var(--glass-rgb),0.6)', backdropFilter: 'blur(20px)',
      borderRadius: 'min(24px, var(--radius-max))', border: '1px solid var(--border-glass)',
      boxShadow: 'var(--shadow-lg), var(--shadow-inner-glass)', ...style }}>
      {items.map((it, i) => {
        const isActive = active === it.label;
        return (
          <button key={it.label} onClick={() => onSelect && onSelect(it.label)} title={it.label} aria-label={it.label}
            style={{ width: 48, height: 48, borderRadius: 'min(15px, var(--radius-max))', border: 'none', cursor: 'pointer',
              background: it.gradient || fills[i % fills.length], color: it.gradient ? '#fff' : inks[i % inks.length],
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(51,37,9,0.25), inset 0 1px 0 rgba(255,255,255,0.4)',
              transform: isActive ? 'translateY(-6px) scale(1.06)' : 'none',
              transition: 'transform var(--dur-fast) var(--ease-spring)' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px) scale(1.06)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = isActive ? 'translateY(-6px) scale(1.06)' : 'none'; }}>
            {it.icon}
          </button>
        );
      })}
    </div>
  );
}
