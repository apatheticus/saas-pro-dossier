export function Pill({ active, onClick, icon, children, style }) {
  const [h, setH] = React.useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 32, padding: '0 14px',
        borderRadius: 'var(--radius-pill)', cursor: 'pointer',
        background: active ? 'var(--fill-brand)' : h ? 'var(--ink-100)' : 'var(--ink-050)',
        color: active ? 'var(--text-on-brand)' : 'var(--ink-600)',
        border: active ? 'none' : '1px solid var(--border-subtle)',
        boxShadow: active ? 'var(--glow-brand)' : 'none',
        fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 600,
        transition: 'all var(--dur-fast) var(--ease-out)', ...style }}>
      {icon}{children}
    </button>
  );
}
